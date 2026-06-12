from flask import Flask, jsonify
from flask_limiter.errors import RateLimitExceeded
from app.extensions import db, migrate, limiter
from config import DevelopmentConfig, ProductionConfig
from app.models import User
from app.Routes.auth import auth
from app.Routes.weather import weather
from app.Routes.main import main
import os



def create_app():
    app = Flask(__name__)
    env = os.getenv('FLASK_ENV', 'development')
    if env == 'development':
        app.config.from_object(DevelopmentConfig)
    elif env == 'production':
        app.config.from_object(ProductionConfig)
    else:
        raise ValueError("FLASK_ENV must be set to 'development' or 'production'")
      
    db.init_app(app)
    migrate.init_app(app,db)
    limiter.init_app(app)
    
    
    app.register_blueprint(auth, url_prefix="/auth")
    app.register_blueprint(weather, url_prefix="/weather")
    app.register_blueprint(main)
    
    
    @app.errorhandler(RateLimitExceeded)
    def handle_rate_limit_exceeded(e):
        return jsonify({"error": "Rate limit exceeded. Please try again later."}), 429

    @app.errorhandler(404)
    def route_not_found(e):
        return jsonify({"error": "Route not found"}), 404

    @app.errorhandler(500)
    def internal_server_error(e):
        return jsonify({"error": "Internal server error"}), 500
    
    return app


