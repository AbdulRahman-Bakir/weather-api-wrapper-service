# 🌦️ Weather App  

A simple weather web application built with **Flask (Python)** on the backend and **JavaScript, HTML, CSS, Bootstrap** on the frontend.  
It fetches real-time weather data using the **Visual Crossing Weather API** and location details using **OpenStreetMap Nominatim API**.

---

## 📋 Project

This project is based on the [Weather API Wrapper Service](https://roadmap.sh/projects/weather-api-wrapper-service) challenge from roadmap.sh.

In this project, instead of relying on our own weather data, we will build a weather API that fetches and returns weather data from a 3rd party API. This project will help you understand how to work with 3rd party APIs, caching, and environment variables.

**Weather API**

As for the actual weather API to use, you can use your favorite one, as a suggestion, here is a link to Visual Crossing's API, it's completely FREE and easy to use.

Regarding the in-memory cache, a pretty common recommendation is to use Redis, you can read more about it here, and as a recommendation, you could use the city code entered by the user as the key, and save there the result from calling the API.

At the same time, when you "set" the value in the cache, you can also give it an expiration time in seconds (using the EX flag on the SET command). That way the cache (the keys) will automatically clean itself when the data is old enough (for example, giving it a 12-hours expiration time).

**Some Tips**

Here are some tips to help you get started:

- Start by creating a simple API that returns a hardcoded weather response. This will help you understand how to structure your API and how to handle requests.
- Use environment variables to store the API key and the Redis connection string. This way, you can easily change them without having to modify your code.
- Make sure to handle errors properly. If the 3rd party API is down, or if the city code is invalid, make sure to return the appropriate error message.
- Use some package or module to make HTTP requests e.g. if you are using Node.js, you can use the axios package, if you are using Python, you can use the requests module.
- Implement rate limiting to prevent abuse of your API. You can use a package like express-rate-limit if you are using Node.js or flask-limiter if you are using Python.

---

## ✨ Features

- 📍 Get weather by city or current coordinates.  
- ⏱️ Caching on client-side (LocalStorage, 30 mins).  
- 🚦 API rate limiting using **Flask-Limiter**.  
- 🔑 Basic authentication for API and pages.  
- 📊 Database support: SQLite (development), MySQL (production).  
- 🌐 Clean, responsive UI with weather icons and forecasts.  

---

## 📂 Project Structure

```bash
Weather-App/
│── app/
│   ├── __init__.py       # Flask app factory
│   ├── models.py         # Database models
│   ├── extensions.py     # Third-Party extensions
│   ├── routes/           # Blueprints (auth, weather, etc.)
│   ├── templates/        # HTML files
│   ├── static/           # CSS,Js and images files
│   ├── utils/            # Utility function
│── migrations/           # Database migration files (exclude from Git)
│── config.py             # Config (dev/prod)
│── run.py                # Entry point
│── requirements.txt      # Dependencies
│── README.md             # Project documentation
```

---
## ⚙️ Setup & Installation  

1. **Clone repo**
```bash
git clone https://github.com/yourusername/weather-app.git
cd weather-app
```

2. Create virtual environment
```bash
python -m venv venv
source venv/bin/activate   # Linux / Mac
venv\Scripts\activate      # Windows
```

3. Install dependencies
```bash
pip install -r requirements.txt
```
4. Configure environment variables
```bash 
SECRET_KEY=your-secret-key
VISUAL_CROSSING_API_KEY=your-visualcrossing-key
MYSQL_DATABASE_URI=mysql+pymysql://user:password@127.0.0.1:3306/WeatherApp
```

5. Database migration
```bash 
flask db upgrade
```

6. Run development server
```bash
flask run
```

## 🚀 Production Setup (without deployment)

- Use MySQL as the database. 
- Run the app with Gunicorn or Waitress instead of flask run.
- Configure Flask-Limiter with Redis or Memcached (not in-memory). 
- Keep your .env file secure.  


## 🛠️ Tech Stack
- Backend: Flask, Flask-Migrate, Flask-Limiter, SQLAlchemy.
- Frontend: HTML, CSS, Bootstrap, JavaScript.
- Database: SQLite (dev), MySQL (prod). 
- APIs: Visual Crossing Weather API, OpenStreetMap Nominatim.

## 📌 Notes
- The migrations/ folder should not be pushed to GitHub (exclude in .gitignore).
- In production, replace the rate limiter’s in-memory storage with Redis or Memcached.

