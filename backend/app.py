import os
from flask import Flask, jsonify
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    CORS(app)

    # Healthcheck Route
    @app.route('/health', methods=['GET'])
    def health():
        return jsonify({"status": "healthy"}), 200

    from routes.predict import predict_bp
    from routes.upload import upload_bp
    app.register_blueprint(predict_bp, url_prefix='/api')
    app.register_blueprint(upload_bp, url_prefix='/api')

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(host='0.0.0.0', port=5001, debug=True)
