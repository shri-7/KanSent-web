def get_fused_sentiment(ml_prediction: dict, transformer_prediction: dict) -> dict:
    """
    Fusion Logic:
    - If both models agree -> return that result.
    - If disagreement -> prioritize transformer output.
    Calculate aggregate confidence score accordingly.
    """
    ml_sentiment = ml_prediction.get('sentiment')
    transformer_sentiment = transformer_prediction.get('sentiment')
    
    ml_conf = ml_prediction.get('confidence', 0.0)
    trans_conf = transformer_prediction.get('confidence', 0.0)
    
    if ml_sentiment == transformer_sentiment:
        return {
            'sentiment': transformer_sentiment,
            'confidence': round(max(ml_conf, trans_conf), 2),
            'method': 'ensemble_agreed'
        }
    else:
        # Prioritize Transformer
        return {
            'sentiment': transformer_sentiment,
            'confidence': round(trans_conf * 0.9, 2), # Penalize confidence slightly due to disagreement
            'method': 'transformer_priority'
        }
