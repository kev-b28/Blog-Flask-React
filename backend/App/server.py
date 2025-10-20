from flask import Flask, request, jsonify, abort, make_response
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import timedelta
from flask_cors import CORS
import os
from dotenv import load_dotenv
from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi
from bson.json_util import dumps

# Setup Mongo client
load_dotenv(".env")

db_url = os.getenv("MONGO_URI")
client = MongoClient(db_url, server_api=ServerApi('1'))
db = client["Blog-Flask-React"]
user_data = db["user_data"]

# Setup endpoints
app = Flask(__name__)
app.config["SECRET_KEY"] = os.getenv("SECRET_JWT")
CORS(app, supports_credentials=True)
jwt = JWTManager(app)


@app.route("/")
def home():
    pass
    
@app.route("/login", methods=["POST"])
def login():
    data = request.get_json()

    username = data["username"]
    password = data["password"]

    result = user_data.find_one({"username" : username}, {"_id" : 0, "password" : 1})

    if not result or result["password"] != password:
        return jsonify({"msg": "Invalid credentials"}), 401
    
    token = create_access_token(identity=username, expires_delta=timedelta(seconds=120))
    
    return jsonify({"access_token": token}), 200

@app.route("/profile/<username>")
def get_profile(username):

    pipeline = [
        { # First, match the username
            "$match" : {"username" : username}
        },
        { # Then dereference the post ids and add them to the result
            "$lookup" : {
                "from" : "posts",
                "localField" : "postIds",
                "foreignField" : "_id",
                "as" : "posts"
            }
        },
        { # Finally, remove the post ids from the result
            "$project" : {
                "postIds" : 0
            }
        }
    ]

    response = dumps(list(user_data.aggregate(pipeline))[0])
    return response

@app.route("/create_post", methods=["POST"])
def create_post():
    if request.method == "POST":
        text = request.get_json()["data"]
        print("Received: " + text)
        return "Post created"
    
    return "Error"