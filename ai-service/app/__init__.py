from flask import Flask
from flask_cors import CORS

from app.routes.ai_routes import ai_blueprint


def create_app():
    app = Flask(__name__)
    CORS(app)
    app.register_blueprint(ai_blueprint, url_prefix="/api")

    @app.get("/health")
    def health():
        return {
            "success": True,
            "message": "FreelanceHub AI service healthy",
        }

    return app

