"""Cruces Custom Detailing client demo, adapted for Streamlit Community Cloud."""
from base64 import b64encode
from pathlib import Path
import streamlit as st

st.set_page_config(page_title="Cruces Custom Detailing | Website Concept", page_icon="✨", layout="wide", initial_sidebar_state="collapsed")
st.set_option("client.toolbarMode", "minimal")

@st.cache_data
def embed_page():
    root = Path(__file__).resolve().parent / "dist"
    html = (root / "index.html").read_text(encoding="utf-8")
    css = (root / "style.css").read_text(encoding="utf-8")
    script = (root / "app.js").read_text(encoding="utf-8")
    for asset in ("hero.webp", "before.webp", "after.webp"):
        uri = "data:image/webp;base64," + b64encode((root / "assets" / asset).read_bytes()).decode("ascii")
        css = css.replace("assets/" + asset, uri)
    return html.replace('<link rel="stylesheet" href="style.css">', "<style>" + css + "</style>").replace('<script src="app.js" defer></script>', "").replace("</body>", "<script>" + script + "</script></body>")

st.html("""
<style>
[data-testid="stHeader"]{height:0!important;background:transparent!important}
[data-testid="stToolbar"]{display:none!important}
.stMainBlockContainer{max-width:none!important;padding:0!important}
[data-testid="stVerticalBlock"]{gap:0!important}
[data-testid="stIFrame"],[data-testid="stIframe"]{width:100%!important;height:100dvh!important;border:none!important;display:block}
</style>
""")
st.iframe(embed_page(), height=900, alt="Cruces Custom Detailing website concept")
