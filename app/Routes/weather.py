from flask import Blueprint, render_template, request, jsonify
from app.utils.decoraters import api_login_required, page_login_required
import os
import requests
from app import limiter


weather = Blueprint("weather", __name__)



# Rendering Routes
###################################################
@weather.route("/dashboard")
@page_login_required
def render_dashboard():
    return render_template("weatherUI/weather.html")



# API Routes
###################################################
@weather.route("/get_weather_by_city", methods=["POST"])
@api_login_required
@limiter.limit("30 per 15 minute")
def get_weather():
    if request.method == "POST":
        city = request.json.get("city")
        # Here you would typically fetch weather data from an external API
        weather_base_url = f"https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/{city}"
        query_params = {
            "unitGroup": "metric",
            "key":os.getenv("VISUAL_CROSSING_API_KEY"),
            "contentType": "json",
            "include": "days",
            "elements":"datetime,tempmax,tempmin,humidity,conditions,precip,temp,windspeed"
        }
        response = requests.get(weather_base_url, params=query_params)
        if response.status_code == 200:
            weather_data = response.json()
            return jsonify(weather_data)
        else:
            return jsonify({"error": f"Could not fetch weather data: {response.text}"}), 500
        
        
@weather.route("/get_weather_by_coords", methods=["POST"])
@api_login_required
def get_weather_data_by_coords():
    if request.method == "POST":
        lat = request.json.get("lat")
        lon = request.json.get("long")
        # Here you would typically fetch weather data from an external API
        weather_base_url = f"https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/{lat},{lon}"
        query_params = {
            "unitGroup": "metric",
            "key":os.getenv("VISUAL_CROSSING_API_KEY"),
            "contentType": "json",
            "include": "days",
            "elements":"datetime,tempmax,tempmin,humidity,conditions,precip,temp,windspeed"
        }
        response = requests.get(weather_base_url, params=query_params)
        if response.status_code == 200:
            weather_data = response.json()
            return jsonify(weather_data)
        else:
            return jsonify({"error": f"Could not fetch weather data: {response.text}"}), 500

@weather.route("/get_city_name", methods=["POST"])
def get_city_name():
    if request.method == "POST":
        coords = request.get_json()
        lat =  coords.get("lat")
        lon = coords.get("lon")
        url = f"https://nominatim.openstreetmap.org/reverse"
        params = {"lat": lat, "lon": lon, "format": "json"}
        headers = {
            "User-Agent":"WeatherApp / 1.0 (dev-AbdulRahmanBakir444@gmail.com)"
        }
        response = requests.get(url, params=params, headers=headers)
        if response.status_code == 200:
            data = response.json()
            cityName = data.get("address", {}).get("city") or \
                data.get("address", {}).get("town") or \
                data.get("address", {}).get("village")
            return jsonify({"cityName":cityName})
        else:
            return jsonify({"error":f"An error happened {response.text}"}), 500