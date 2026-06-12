from app.extensions import db 
from werkzeug.security import generate_password_hash, check_password_hash

class User(db.Model):
    """User model."""
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(12), unique=True, nullable=False)
    password_hash = db.Column(db.String(128), nullable=False)
    username = db.Column(db.String(50), nullable=False)
    
    def __init__(self, email, username):
        self.email = email
        self.username = username
    
    def set_password(self, password):
        """Set the user's password."""
        self.password_hash = generate_password_hash(password, method="pbkdf2:sha256")
        
    def check_password(self, password):
        """Check the user's password."""
        return self.password_hash and check_password_hash(self.password_hash, password)
    
    def __repr__(self):
        return f"User('{self.email}', '{self.username}')"
    
