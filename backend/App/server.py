from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from dotenv import load_dotenv
from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi
from bson.json_util import dumps

load_dotenv("mongo.env")

db_url = os.getenv("MONGO_URI")
client = MongoClient(db_url, server_api=ServerApi('1'))
db = client["Blog-Flask-React"]
col = db["user_data"]

x = col.find_one()

app = Flask(__name__)
CORS(app)

# test_profile = {"posts" : [{"title" : "Test post 1", "content" : "Pretend this says something very important"},
#                            {"title" : "Test post 2", "content" : "Pretend this says something very important"},
#                            {"title" : "Test post 3", "content" : "Pretend this says something very important"}]}

@app.route("/profile")
def get_profile():
    test = dumps(x)
    response = test
    return response

@app.route("/create_post", methods=["POST"])
def create_post():
    if request.method == "POST":
        text = request.get_json()["data"]
        print("Received: " + text)
        return "Post created"
    
    return "Error"