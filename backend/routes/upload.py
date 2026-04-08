from flask import Blueprint, request, jsonify
import pandas as pd
import io

from utils.preprocessing import clean_text, detect_language
from utils.translation import translate_kannada_to_english
from utils.fusion import get_fused_sentiment
from models.ml_model import ml_model_instance
from models.transformer_model import transformer_model_instance

upload_bp = Blueprint('upload', __name__)

def process_single_row(raw_text):
    if not isinstance(raw_text, str):
        return 'neutral', 0.0

    cleaned_text = clean_text(raw_text)
    lang = detect_language(cleaned_text)
    
    if lang in ['kannada', 'code-mixed']:
        english_text = translate_kannada_to_english(cleaned_text)
    else:
        english_text = cleaned_text

    ml_pred = ml_model_instance.predict(english_text)
    transformer_pred = transformer_model_instance.predict(cleaned_text if lang != 'kannada' else english_text)
    fused_result = get_fused_sentiment(ml_pred, transformer_pred)
    
    return fused_result['sentiment'], fused_result['confidence']

@upload_bp.route('/upload', methods=['POST'])
def upload_csv():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part. Please upload a csv.'}), 400
        
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    if not file.filename.endswith('.csv'):
        return jsonify({'error': 'Only CSV files are supported'}), 400

    try:
        # Read the csv file from the stream
        stream = io.StringIO(file.stream.read().decode("UTF8"), newline=None)
        df = pd.read_csv(stream)
        
        # If no explicit "text" coll, try falling back to the first column
        if 'text' not in df.columns and len(df.columns) > 0:
            df.rename(columns={df.columns[0]: 'text'}, inplace=True)

        sentiments = []
        confidences = []
        
        summary = {"positive": 0, "negative": 0, "neutral": 0}

        for idx, row in df.iterrows():
            text_val = row.get('text', '')
            sentiment, conf = process_single_row(text_val)
            sentiments.append(sentiment)
            confidences.append(conf)
            if sentiment in summary:
                summary[sentiment] += 1
            else:
                summary['neutral'] += 1

        df['predicted_sentiment'] = sentiments
        df['confidence'] = confidences

        result_data = df.to_dict(orient='records')
        
        return jsonify({
            'summary': summary,
            'total_rows': len(df),
            'data': result_data
        }), 200

    except Exception as e:
        return jsonify({'error': f'Failed to process file: {str(e)}'}), 500
