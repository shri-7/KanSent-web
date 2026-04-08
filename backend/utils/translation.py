from deep_translator import GoogleTranslator

def translate_kannada_to_english(text: str, source_lang='kn') -> str:
    """
    Translates Kannada text to English using deep-translator. 
    If code-mixed, deep-translator will handle translation of Kannada components smoothly while retaining English context generally.
    """
    try:
        translated = GoogleTranslator(source='auto', target='en').translate(text)
        return translated
    except Exception as e:
        print(f"Translation logic error: {e}")
        return text  # Fallback to original text if translation fails
