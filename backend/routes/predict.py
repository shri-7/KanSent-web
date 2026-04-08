from flask import Blueprint, request, jsonify
from utils.preprocessing import clean_text, detect_language
from utils.translation import translate_kannada_to_english
from utils.fusion import get_fused_sentiment
from models.ml_model import ml_model_instance
from models.transformer_model import transformer_model_instance

predict_bp = Blueprint('predict', __name__)

@predict_bp.route('/predict', methods=['POST'])
def predict_sentiment():
    data = request.get_json()
    if not data or 'text' not in data:
        return jsonify({'error': 'Invalid request. "text" field is required.'}), 400

    raw_text = data['text']
    
    # 1. Preprocessing
    cleaned_text = clean_text(raw_text)
    lang = detect_language(cleaned_text)
    
    # 2. Translation
    if lang in ['kannada', 'code-mixed']:
        english_text = translate_kannada_to_english(cleaned_text)
    else:
        english_text = cleaned_text

    # 3. Model Predictions
    ml_pred = ml_model_instance.predict(english_text)
    transformer_pred = transformer_model_instance.predict(cleaned_text if lang != 'kannada' else english_text)

    # 4. Fusion Logic
    fused_result = get_fused_sentiment(ml_pred, transformer_pred)
    
    response = {
        'original_text': raw_text,
        'detected_language': lang,
        'sentiment': fused_result['sentiment'],
        'confidence': fused_result['confidence'],
        'method': fused_result['method'],
        'breakdowns': {
            'ml_model': ml_pred,
            'transformer_model': transformer_pred
        }
    }
    
    return jsonify(response), 200
