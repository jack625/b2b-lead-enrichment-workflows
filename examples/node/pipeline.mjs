import { mkdir, writeFile } from 'node:fs/promises';

const APIFY_TOKEN = process.env.APIFY_TOKEN;
if (!APIFY_TOKEN) {
    console.error('Error: Please set the APIFY_TOKEN environment variable.');
    process.exit(1);
}

const SOURCE_ACTOR = process.argv[2] || 'fairdata_studio~hktdc-exhibitor-scraper';
const ENRICHER_ACTOR = 'fairdata_studio~website-contact-enricher';

const DEFAULT_INPUTS = {
    'fairdata_studio~hktdc-exhibitor-scraper': {
        fairs: ['hktoyfair'],
        includeDetails: true,
        maxItems: 25,
        deduplicateByCompany: true,
    },
    'fairdata_studio~freight-forwarder-directory-scraper': {
        sources: ['fiata', 'wcaworld'],
        countries: ['DE'],
        includeWcaDetails: true,
        maxItems: 25,
    },
    'fairdata_studio~fiera-milano-exhibitor-scraper': {
        fairs: ['hostmilano'],
        language: 'en',
        maxItems: 25,
    },
};

async function runActorAndWait(actorId, input) {
    const res = await fetch(
        `https://api.apify.com/v2/acts/${actorId}/runs?waitForFinish=300`,
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${APIFY_TOKEN}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(input),
        }
    );

    if (!res.ok) {
        throw new Error(`Apify API error ${res.status} for ${actorId}: ${await res.text()}`);
    }

    const json = await res.json();
    const run = json.data;
    if (run.status !== 'SUCCEEDED') {
        throw new Error(`Run ${run.id} ended with status=${run.status}`);
    }
    return run;
}

async function fetchDatasetItems(datasetId) {
    const res = await fetch(
        `https://api.apify.com/v2/datasets/${datasetId}/items?clean=true&format=json`,
        {
            headers: { Authorization: `Bearer ${APIFY_TOKEN}` },
        }
    );
    if (!res.ok) {
        throw new Error(`Dataset fetch error ${res.status}: ${await res.text()}`);
    }
    return res.json();
}

function toCsv(rows) {
    const headers = [
        'domain',
        'sourceCompanyName',
        'companyTitle',
        'primaryEmail',
        'primaryPhone',
        'linkedinUrl',
        'whatsappUrl',
        'status',
    ];
    const escape = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const lines = [headers.join(',')];
    for (const row of rows) {
        lines.push(headers.map((h) => escape(row[h])).join(','));
    }
    return lines.join('\n');
}

async function main() {
    const sourceInput = DEFAULT_INPUTS[SOURCE_ACTOR] ?? { maxItems: 25 };
    console.log(`[1/3] Running source actor: ${SOURCE_ACTOR}...`);
    const sourceRun = await runActorAndWait(SOURCE_ACTOR, sourceInput);
    console.log(`Source datasetId: ${sourceRun.defaultDatasetId}`);

    console.log(`[2/3] Chaining dataset into ${ENRICHER_ACTOR}...`);
    const enricherRun = await runActorAndWait(ENRICHER_ACTOR, {
        sourceDatasetId: sourceRun.defaultDatasetId,
        websiteField: 'website',
        maxPagesPerSite: 3,
        excludeNoReply: true,
        includeEmptyResults: true,
        concurrency: 5,
        maxItems: 25,
    });

    console.log(`[3/3] Downloading enriched leads from dataset ${enricherRun.defaultDatasetId}...`);
    const items = await fetchDatasetItems(enricherRun.defaultDatasetId);

    await mkdir('./output', { recursive: true });
    await writeFile('./output/enriched_leads.json', JSON.stringify(items, null, 2), 'utf-8');
    await writeFile('./output/enriched_leads.csv', toCsv(items), 'utf-8');

    const enrichedCount = items.filter((x) => x.hasContacts).length;
    console.log(`Done! Saved ${items.length} row(s) (${enrichedCount} with contacts) to ./output/enriched_leads.{json,csv}`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
