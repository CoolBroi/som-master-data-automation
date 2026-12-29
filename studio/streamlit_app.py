"""Run SOM Studio as a browser-local workbook workspace on Streamlit."""
from pathlib import Path

import streamlit as st

st.set_page_config(
    page_title="SOM Studio",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# Reserve space for the Community Cloud toolbar. The workspace scrolls inside
# the frame so that its own navigation, dialogs and table headers stay usable.
st.html("""
<style>
[data-testid="stMainBlockContainer"] {
    max-width: none;
    padding: 3.75rem 0 0;
}
[data-testid="stMain"] iframe {
    width: 100%;
    height: calc(100vh - 3.75rem) !important;
    height: calc(100dvh - 3.75rem) !important;
    display: block;
    border: 0;
}
</style>
""")

# Only embed this bundled document. All Excel input and export stays in JS.
st.iframe(Path(__file__).with_name("index.html"), height=880)
