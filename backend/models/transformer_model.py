from transformers import pipeline

class TransformerSentimentModel:
    def __init__(self):
        print("Loading Transformer model (Multilingual BERT)...")
        try:
            # nlptown/bert-base-multilingual-uncased-sentiment handles multiple languages, 
            # including english & some indic contexts, yielding a 1-5 star rating.
            self.nlp_pipeline = pipeline(
                "sentiment-analysis", 
                model="nlptown/bert-base-multilingual-uncased-sentiment",
                tokenizer="nlptown/bert-base-multilingual-uncased-sentiment"
            )
            self.is_loaded = True
            print("Transformer loading complete.")
        except Exception as e:
            print(f"Error loading transformer: {e}")
            self.is_loaded = False

    def predict(self, text: str) -> dict:
        if not self.is_loaded:
            return {"sentiment": "neutral", "confidence": 0.50}
        
        try:
            result = self.nlp_pipeline(text)[0]
            # Result format: {'label': '5 stars', 'score': 0.85}
            label_str = result['label']
            stars = int(label_str.split(' ')[0])
            
            if stars <= 2:
                sentiment = "negative"
            elif stars == 3:
                sentiment = "neutral"
            else:
                sentiment = "positive"
                
            return {
                "sentiment": sentiment,
                "confidence": round(float(result['score']), 2)
            }
        except Exception as e:
            print(f"Transformer Prediction Error: {e}")
            return {"sentiment": "neutral", "confidence": 0.50, "error": str(e)}

# Singleton instance
transformer_model_instance = TransformerSentimentModel()
