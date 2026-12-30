# SOM Studio V4

Prepare SAP SOM master data from an existing 33-column workbook or SAP exports. Add a CC ratecard to reconcile Tower and Track, review unmatched lines and export Excel workbooks.

## SAP exports

In **Data upload → SAP exports**, start with VBRP. The other uploads are optional.

| File | Role |
| --- | --- |
| VBRP | Billing items, sold-to, product, project, plant and billing history |
| PROJ | Project definitions and customer SOW numbers |
| PRPS | Billable WBS elements, preferring level 3 and then level 1, with plant as a tie-breaker |
| CC ratecard | Tower and Track reconciliation |
| VBRK | Additional cancellation checks, billing header fields and available CSOW numbers |
| VBAP | Sales order links and rejection warnings |

Include billing document, item, item description, project definition, plant, sold-to, billing category and billing date in VBRP. If two columns say `Doc.Cat.`, keep the billing one immediately before `BillT`, or rename that column `Billing Document Category`. VBRK can supply missing customer or billing category fields for matching documents.

The app keeps invoice category M and excludes known cancellations. With only cancellation references, reversals outside the export may be missed. Use VBRK with the cancellation flag for a stronger check. Partial VBRK files enrich matching documents. Remaining eligible VBRP lines are retained with a warning. Missing dates are flagged.

Use the **Missing CSOW** filter on Master data. The audit sheet records the CSOW source. Missing and conflicting values remain blank.

Run the synthetic billing checks with `node tests/billing.cjs` on Node.js 20 or later.

## Run locally

```bash
python -m pip install -r requirements.txt
python -m streamlit run app.py
```

For Streamlit Community Cloud use repository `CoolBroi/som-master-data-automation`, branch `main`, and entry point `app.py`. The entry point loads `studio/streamlit_app.py` and its bundled `studio/index.html`.

You can also download `studio/index.html` and open the saved file in Chrome or Edge. V4 processes Excel files locally in the browser. It has no live SAP connection. Use approved data only and keep customer workbooks out of this public repository.

## Export Excel

- **Export all** includes every line for the loaded customer across all pages, including unchecked, unmatched and zero-quantity lines. It includes a 33-column SOM draft and an audit sheet.
- **Export selected** includes only checked matches.
- If a browser blocks automatic downloads, use **Download Excel** in the export window. The standalone HTML supports **Save As** in compatible browsers. **Copy sheet** copies worksheet values for pasting into Excel.

Check provisional matches and missing fields before migration. Export your work before refreshing or changing sessions.

## Earlier demo

To run the previous Python demo separately, use `python -m streamlit run legacy_app.py`. The earlier demo processes uploads in the Streamlit app session.
