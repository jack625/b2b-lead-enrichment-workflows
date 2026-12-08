import csv
import json
import os
import sys
from pathlib import Path
import requests

APIFY_TOKEN = os.environ.get("APIFY_TOKEN")
if not APIFY_TOKEN:
    print("Error: Please set the APIFY_TOKEN environment variable.", file=sys.stderr)
    sys.exit(1)

SOURCE_ACTOR = sys.argv[1] if len(sys.argv) > 1 else "fairdata_studio~hktdc-exhibitor-scraper"
ENRICHER_ACTOR = "fairdata_studio~website-contact-enricher"

DEFAULT_INPUTS = {
    "fairdata_studio~hktdc-exhibitor-scraper": {
        "fairs": ["hktoyfair"],
        "includeDetails": True,
        "maxItems": 25,
        "deduplicateByCompany": True,
    },
    "fairdata_studio~freight-forwarder-directory-scraper": {
        "sources": ["fiata", "wcaworld"],
        "countries": ["DE"],
        "includeWcaDetails": True,
        "maxItems": 25,
    },
    "fairdata_studio~fiera-milano-exhibitor-scraper": {
        "fairs": ["hostmilano"],
        "language": "en",
        "maxItems": 25,
    },
}


def run_actor_and_wait(actor_id: str, actor_input: dict) -> dict:
    resp = requests.post(
        f"https://api.apify.com/v2/acts/{actor_id}/runs",
        params={"waitForFinish": 300},
        headers={"Authorization": f"Bearer {APIFY_TOKEN}"},
        json=actor_input,
        timeout=320,
    )
    resp.raise_for_status()
    run = resp.json()["data"]
    if run.get("status") != "SUCCEEDED":
        raise RuntimeError(f"Run {run.get('id')} ended with status={run.get('status')}")
    return run


def fetch_dataset_items(dataset_id: str) -> list[dict]:
    resp = requests.get(
        f"https://api.apify.com/v2/datasets/{dataset_id}/items",
        params={"clean": "true", "format": "json"},
        headers={"Authorization": f"Bearer {APIFY_TOKEN}"},
        timeout=60,
    )
    resp.raise_for_status()
    return resp.json()


def main() -> None:
    source_input = DEFAULT_INPUTS.get(SOURCE_ACTOR, {"maxItems": 25})
    print(f"[1/3] Running source actor: {SOURCE_ACTOR}...")
    source_run = run_actor_and_wait(SOURCE_ACTOR, source_input)
    source_dataset_id = source_run["defaultDatasetId"]
    print(f"Source datasetId: {source_dataset_id}")

    print(f"[2/3] Chaining dataset into {ENRICHER_ACTOR}...")
    enricher_run = run_actor_and_wait(
        ENRICHER_ACTOR,
        {
            "sourceDatasetId": source_dataset_id,
            "websiteField": "website",
            "maxPagesPerSite": 3,
            "excludeNoReply": True,
            "includeEmptyResults": True,
            "concurrency": 5,
            "maxItems": 25,
        },
    )

    print(f"[3/3] Downloading enriched leads from dataset {enricher_run['defaultDatasetId']}...")
    items = fetch_dataset_items(enricher_run["defaultDatasetId"])

    out_dir = Path("output")
    out_dir.mkdir(parents=True, exist_ok=True)
    (out_dir / "enriched_leads.json").write_text(
        json.dumps(items, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    headers = [
        "domain",
        "sourceCompanyName",
        "companyTitle",
        "primaryEmail",
        "primaryPhone",
        "linkedinUrl",
        "whatsappUrl",
        "status",
    ]
    with (out_dir / "enriched_leads.csv").open("w", newline="", encoding="utf-8-sig") as f:
        writer = csv.DictWriter(f, fieldnames=headers, extrasaction="ignore")
        writer.writeheader()
        writer.writerows(items)

    enriched_count = sum(1 for row in items if row.get("hasContacts"))
    print(f"Done! Saved {len(items)} row(s) ({enriched_count} with contacts) to output/enriched_leads.{{json,csv}}")


if __name__ == "__main__":
    main()
