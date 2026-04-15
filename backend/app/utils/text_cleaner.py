import re

def clean_text(text: str) -> str:
    # Remove extra whitespace, page numbers, etc.
    text = re.sub(r'\n\s*\n', '\n\n', text)
    text = re.sub(r'Page \d+ of \d+', '', text)
    return text.strip()