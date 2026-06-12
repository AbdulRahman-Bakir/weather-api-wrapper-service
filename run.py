from app import create_app
from dotenv import load_dotenv
from waitress import serve

load_dotenv()  # Load environment variables from .env file

app = create_app()


if __name__ == "__main__":
    serve(app, host="0.0.0.0", port=5000)
    