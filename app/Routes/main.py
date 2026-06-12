from flask import Blueprint, render_template, session 


main = Blueprint("main", __name__)
# Rendering Routes
################################################### 

@main.route("/")
def index():
    if "user_id" in session:
        return render_template("WeatherUI/weather.html", css_file="weather.css", js_file="weather.js")
    return render_template("auth/login.html", css_file="login.css", js_file="login.js")