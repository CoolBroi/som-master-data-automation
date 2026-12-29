# SOM Studio V3

Prepare SAP SOM master data from an existing 33-column workbook or SAP exports. Add a CC ratecard to reconcile Tower and Track, review unmatched lines and export Excel workbooks.

## Run locally

```bash
python -m pip install -r requirements.txt
python -m streamlit run app.py
```

For Streamlit Community Cloud use repository `CoolBroi/som-master-data-automation`, branch `main`, and entry point `app.py`. The entry point loads `studio/streamlit_app.py` and its bundled `studio/index.html`.

You can also download `studio/index.html` and open the saved file in Chrome or Edge. V3 processes Excel files locally in the browser. It has no live SAP connection. Use approved data only and keep customer workbooks out of this public repository.

## Export Excel

- **Export all** includes every line for the loaded customer across all pages, including unchecked, unmatched and zero-quantity lines. It includes a 33-column SOM draft and an audit sheet.
- **Export selected** includes only checked matches.
- If a browser blocks automatic downloads, use **Download Excel** in the export window. The standalone HTML supports **Save As** in compatible browsers. **Copy sheet** copies worksheet values for pasting into Excel.

Check provisional matches and missing fields before migration. Export your work before refreshing or changing sessions.

## Earlier demo

To run the previous Python demo separately, use `python -m streamlit run legacy_app.py`. The earlier demo processes uploads in the Streamlit app session.
