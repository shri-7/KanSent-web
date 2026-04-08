import re

def clean_text(text: str) -> str:
    """
    Removes punctuation and special characters, and normalizes space.
    """
    text = re.sub(r'[^\w\s]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text

def detect_language(text: str) -> str:
    """
    Checks if text contains Kannada script, English script, or is Code-Mixed.
    Kannada Unicode range: \u0C80-\u0CFF
    """
    has_kannada = bool(re.search(r'[\u0C80-\u0CFF]', text))
    has_english = bool(re.search(r'[a-zA-Z]', text))

    if has_kannada and has_english:
        return 'code-mixed'
    elif has_kannada:
        return 'kannada'
    elif has_english:
        return 'english'
    return 'unknown'
