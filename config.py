import os 
from dotenv import load_dotenv
load_dotenv()
BASE_DIR = os.path.abspath(os.path.dirname(__file__))
class Config:
    """Base configuration class."""
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    SECRET_KEY = os.getenv('SECRET_KEY')

class DevelopmentConfig(Config):
    """Development configuration class."""
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = "sqlite:///"+ os.path.join(BASE_DIR,"app","dev.db")
    
class ProductionConfig(Config):
    """Production configuration class."""
    DEBUG = True
    SQLALCHEMY_DATABASE_URI = os.getenv('MYSQL_DATABASE_URI')

