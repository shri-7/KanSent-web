# KanSent AI: A Hybrid Kannada Sentiment Analysis Web Platform

**KanSent AI** performs sentiment analysis on single-line text or a CSV file of texts, utilizing a Multinomial Naive Bayes ML model and a multilingual Transformer model (Hugging Face). It also features language detection and translation mechanisms utilizing `deep-translator`.

## Prerequisites
- Python 3.9+
- Node.js & npm

## Backend Setup Instructions
1. Navigate to the `backend` directory: `cd backend`
2. Create a virtual environment: `python -m venv venv`
3. Activate the virtual environment:
   - macOS/Linux: `source venv/bin/activate`
   - Windows: `venv\Scripts\activate`
4. Install requirements: `pip install -r requirements.txt`
5. Run the server: `python app.py`

## Frontend Setup Instructions
1. Navigate to the `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Run the development server: `npm run dev`

## Available Endpoints (Backend)
- `GET /health` : Check service status
- `POST /api/predict` : Predict sentiment for a text payload
- `POST /api/upload` : Upload and process a CSV block
