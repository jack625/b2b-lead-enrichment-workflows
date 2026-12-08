# B2B Trade Fair & Freight Forwarder Lead Enrichment Workflows (Apify + n8n + MCP)

## Quick start: Turn company websites into a contact list

Already have a list of company websites? Use Website Contact & Email Enricher on its own, without running a trade fair or directory scraper. It returns public business emails, phone numbers, and LinkedIn company pages when available. Export the results as CSV or JSON.

**[Try the Quick Example on Apify](https://apify.com/fairdata_studio/website-contact-enricher#quick-example)**

**Sample input**

```json
{
  "websites": ["https://supplier-a.example/", "https://supplier-b.example/en/", "https://supplier-c.example"],
  "maxPagesPerSite": 3
}
```

**Sample output** (two rows from a real run; domains and contact details are masked, and `null` values are unchanged)

| `domain` | `primaryEmail` | `primaryPhone` | `linkedinUrl` |
| --- | --- | --- | --- |
| `supplier-a.example` | `info@supplier-a.example` | `+49 [redacted]` | `null` |
| `supplier-b.example` | `headoffice@supplier-b.example` | `+49 [redacted]` | `[company profile redacted]` |

Replace the `.example` URLs with websites you own or are authorized to use.

## Build a workflow with n8n, MCP, Node.js, or Python

Ready-to-run automation templates, **Claude Desktop / Cursor MCP** configs, **n8n** workflows, and **Node.js / Python** scripts to extract and enrich structured B2B leads from global trade shows and logistics directories — without maintaining brittle headless browsers or paying per-run empty-result fees.

```mermaid
flowchart LR
    A["1. Source Directory Actor\n(HKTDC / Fiera Milano / FIATA & WCAworld)"] -->|"defaultDatasetId\n(companyName, website, booth, roles)"| B["2. Website Contact Enricher\n(sourceDatasetId chaining)"]
    B -->|"emails, phones, LinkedIn, WhatsApp"| C["3. Ready-to-Outreach Output\n(CSV / Excel / CRM / n8n / Claude MCP)"]
```

---

## Live Apify Store Actors Used in These Workflows

| Actor | Coverage & Specialty | Key Output Fields | Pricing Model |
| --- | --- | --- | --- |
| [**HKTDC Exhibitor Scraper**](https://apify.com/fairdata_studio/hktdc-exhibitor-scraper) | 14+ Hong Kong flagship fairs (Electronics, Toys, Lighting, Jewellery, Watch, Gifts, Optical, Medical) | `companyName`, `website`, `contactPerson`, `contactPosition`, `booth`, `brands`, `businessNature`, `certifications`, `supplierStoreUrl` | `$0` start · `$3.50 / 1K` (`0 results = $0`) |
| [**Global Freight Forwarder Scraper**](https://apify.com/fairdata_studio/freight-forwarder-directory-scraper) | **FIATA** (156 countries) + **WCAworld** (197 countries, 13,357+ offices) | `companyName`, `email` (FIATA), `phone`, `website`, `primaryContactName`, `primaryContactTitle`, `networks`, `certifications` (`IATA`, `AEO`) | `$0` start · `$4.00 / 1K` (`0 results = $0`) |
| [**Fiera Milano Exhibitor Scraper**](https://apify.com/fairdata_studio/fiera-milano-exhibitor-scraper) | HostMilano, TUTTOFOOD, MADE expo, BI-MU, SICUREZZA, Milano Home, PTE, Myplant & Garden | `companyName`, `email`, `phone`, `website`, `fullAddress`, `hall`, `booth`, `categories`, `description` | `$0` start · `$2.90 / 1K` (`0 results = $0`) |
| [**Website Contact & Email Enricher**](https://apify.com/fairdata_studio/website-contact-enricher) | Multilingual `/contact`, `/impressum`, `/about` crawler + `sourceDatasetId` chaining | `primaryEmail`, `emails`, `primaryPhone`, `phones`, `linkedinUrl`, `whatsappUrl`, `facebookUrl`, `instagramUrl`, `pagesVisited` | `$0` start · `$5.00 / 1K` (`0 contacts = $0`) |
| [**EU TED Procurement Monitor & Tender Diff Tracker**](https://apify.com/fairdata_studio/eu-ted-procurement-monitor) | Official EU TED Search API v3 (27 EU + EEA/UK) — dual-mode incremental discovery + procedure lifecycle diff | `publicationNumber`, `procedureIdentifier`, `lifecycleStage`, `changeEvents`, `deadlineDate`, `deadlineDeltaDays`, `buyerName`, `cpvCodes`, `awardedValue`, `diffDetails`, `tedUrl` | `$0` start · `$4.00 / 1K` (`0 new/changes = $0`) |

---

## 5 Ready-to-Use B2B & Public Procurement Workflows

### 1. HKTDC Hong Kong Trade Fairs -> Company Email & LinkedIn Enrichment
HKTDC publicly publishes company websites, decision-maker names/titles (`Director`, `Founder`, `Sales Manager`), factory locations, OEM/ODM capabilities, and `sourcing.hktdc.com` store URLs, while routing emails via enquiry forms.
- Import [`workflows/n8n-hktdc-to-email-enricher.json`](./workflows/n8n-hktdc-to-email-enricher.json) into n8n or run [`examples/node/pipeline.mjs`](./examples/node/pipeline.mjs).
- The pipeline automatically passes HKTDC's `defaultDatasetId` into **Website Contact & Email Enricher** (`websiteField: "website"`), visiting each exhibitor's homepage and `/contact` / `/about` pages to extract public `sales@` / `info@` emails, phones, and LinkedIn profiles.

### 2. Global Freight Forwarders (FIATA + WCAworld) -> Direct Agent Outreach List
- **FIATA** members include decoded public emails, phones, websites, and responsible directors across 156 countries.
- **WCAworld** members include websites, head-office phones/faxes, IATA/AEO certifications, and office contact titles across 197 countries (member emails are login-gated on WCAworld).
- Import [`workflows/n8n-freight-forwarders-to-enricher.json`](./workflows/n8n-freight-forwarders-to-enricher.json) to combine both directories and automatically enrich WCAworld agent websites (`impressum` / `contact`) for public `info@` / `ops@` emails and LinkedIn company pages.

### 3. European Hospitality, Food & Industrial Trade Shows (Fiera Milano)
- Run [**Fiera Milano Exhibitor Scraper**](https://apify.com/fairdata_studio/fiera-milano-exhibitor-scraper) on `hostmilano`, `tuttofood`, `madeexpo`, `bimu`, or `sicurezza` to get company websites, public emails, phone numbers, and full Italian/EU street addresses directly in one fast JSON run.

### 4. Standalone Website Contact Enrichment (Any URL List or Apify Dataset)
- Feed any domain list (`websites`) or existing Apify dataset (`sourceDatasetId`) into [**Website Contact & Email Enricher**](https://apify.com/fairdata_studio/website-contact-enricher).
- Domains with zero extracted contacts are preserved in your output with `status: "no_contacts"` or `"error"` at **$0.00 charge**.

### 5. EU Public Procurement Discovery & Tender Lifecycle Diff Alerts (EU TED)
- Import [`workflows/n8n-eu-ted-procurement-diff-monitor.json`](./workflows/n8n-eu-ted-procurement-diff-monitor.json) into n8n to run a daily scheduled monitor on [**EU TED Procurement Monitor & Tender Diff Tracker**](https://apify.com/fairdata_studio/eu-ted-procurement-monitor).
- Connects directly to the official EU TED Search API v3 with **zero external API keys** and **zero personal PII** (contracting authorities, CPV codes, contract values, and awarded entities only).
- Stores baseline snapshots in Apify Key-Value Store (`eu-ted-monitor-state`) so scheduled runs emit only unseen tenders (`incrementalOnly: true`) and lifecycle changes such as deadline extensions (`DEADLINE_CHANGED` + `deadlineDeltaDays`), corrigenda (`NEW_CORRIGENDUM`), and contract awards (`CONTRACT_AWARDED`) — incurring **`$0` event fees** when nothing changed.

---

## Quickstart: Claude Desktop / Cursor MCP

Add [`mcp/claude_desktop_config.json`](./mcp/claude_desktop_config.json) to your MCP client configuration and replace `YOUR_APIFY_API_TOKEN` with your Apify token:

```json
{
  "mcpServers": {
    "apify-fairdata-b2b": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server",
        "--actors",
        "fairdata_studio/hktdc-exhibitor-scraper,fairdata_studio/freight-forwarder-directory-scraper,fairdata_studio/fiera-milano-exhibitor-scraper,fairdata_studio/website-contact-enricher,fairdata_studio/eu-ted-procurement-monitor"
      ],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

Example prompts once connected:
> *"Use `hktdc-exhibitor-scraper` to fetch 30 OEM toy manufacturers from `hktoyfair`, then pass that dataset ID into `website-contact-enricher` to extract their public business emails and LinkedIn URLs."*
>
> *"Use `eu-ted-procurement-monitor` in `watchlist_diff` mode to check TED notice IDs `651014-2026` and `733300-2026` for any deadline extensions, corrigenda, or contract awards."*

---

## Quickstart: Node.js 20+ & Python

### Node.js (zero dependencies, native `fetch`)
```bash
export APIFY_TOKEN="your_apify_api_token"
node examples/node/pipeline.mjs fairdata_studio~hktdc-exhibitor-scraper
```

### Python 3
```bash
pip install -r examples/python/requirements.txt
export APIFY_TOKEN="your_apify_api_token"
python examples/python/pipeline.py fairdata_studio~freight-forwarder-directory-scraper
```

Both scripts export clean `output/enriched_leads.json` and UTF-8 `output/enriched_leads.csv` files.

---

## Sample Output Fields (Anonymized Schema)

| Field | Example Value | Source |
| --- | --- | --- |
| `companyName` | `Example Logistics GmbH` | HKTDC / FIATA / WCAworld / Fiera Milano |
| `website` | `https://www.example-logistics.de/` | Source directory |
| `primaryEmail` | `info@example-logistics.de` | Contact Enricher / FIATA / Fiera Milano |
| `primaryPhone` | `+49 40 1234 5670` | Contact Enricher / Directory |
| `linkedinUrl` | `https://www.linkedin.com/company/example-logistics/` | Contact Enricher |
| `primaryContactTitle` | `Managing Director` | HKTDC / FIATA / WCAworld |
| `certifications` | `["IATA", "AEO"]` | WCAworld / HKTDC |

---

## Compliance & Responsible Use

- These open-source templates are provided independently and are not affiliated with HKTDC, Fiera Milano S.p.A., FIATA, WCAworld, or the European Union.
- All referenced Actors read only publicly accessible web pages or official open APIs without bypassing authentication walls or anti-bot protections.
- **EU TED Attribution**: Public procurement notices from EU TED are reused under **Commission Decision 2011/833/EU** (`Source: TED (ted.europa.eu), © European Union, 1998-2026`), and `eu-ted-procurement-monitor` deliberately excludes personal contact emails/phones.
- Users are solely responsible for ensuring that any automated data processing and B2B outreach complies with target website Terms of Service and applicable privacy/anti-spam regulations (such as GDPR, CCPA, and CAN-SPAM).

## License

[MIT](./LICENSE) — Copyright (c) 2026 FairData Studio
