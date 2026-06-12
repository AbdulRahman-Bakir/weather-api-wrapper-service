from flask import Blueprint, request, jsonify, session, render_template
from app.extensions import db
from app.models import User
from app.utils.helpers import is_valid_email, is_valid_password, passwords_match

auth = Blueprint("auth", __name__)

# Authentication routes
###################################################

@auth.route("/signup", methods=["POST"])
def signup():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")
    username = data.get("username")
    confirm_pw = data.get("confirmPassword")

    if not email or not password or not username:
        return jsonify({"error": "Missing required fields"}), 400
    
    # Check data validity
    if not is_valid_email(email):
        return jsonify({"error": "Invalid email format"}), 400
    if not is_valid_password(password):
        return jsonify({"error": "Password too weak"}), 400
    if not passwords_match(password, confirm_pw):
        return jsonify({"error": "Passwords do not match"}), 400
    
    user = User.query.filter_by(email=email).first()
    if user:
        return jsonify({"error": "User already exists"}), 409  # conflict

    new_user = User(email=email, username=username)
    new_user.set_password(password)
    db.session.add(new_user)
    db.session.commit()

    return jsonify({"message": "User created successfully"}), 201


@auth.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Missing credentials"}), 400

    if not is_valid_email(email):
        return jsonify({"error": "Invalid email format"}), 400
    if not is_valid_password(password):
        return jsonify({"error": "Password too weak"}), 400
    
    user = User.query.filter_by(email=email).first()
    if user and user.check_password(password):
        session["user_id"] = user.id
        return jsonify({"message": "Login successful"}), 200
    else:
        return jsonify({"error": "Invalid credentials"}), 401


@auth.route("/logout", methods=["POST"])
def logout():
    session.pop("user_id", None)
    return jsonify({"message": "Logged out"}), 200


# Rendering Routes
##############################################

@auth.route("/login_page")
def render_login_page():
    return render_template("auth/login.html", css_file="login.css", js_file="login.js")


@auth.route("/signup_page")
def render_signup_page():
    return render_template("auth/signup.html", css_file="signup.css", js_file="signup.js")
