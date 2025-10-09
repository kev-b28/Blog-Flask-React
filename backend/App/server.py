from flask import Flask, request, jsonify, abort
from flask_cors import CORS
import os
from dotenv import load_dotenv
from pymongo.mongo_client import MongoClient
from pymongo.server_api import ServerApi
from bson.json_util import dumps

# Setup Mongo client
load_dotenv("mongo.env")

db_url = os.getenv("MONGO_URI")
client = MongoClient(db_url, server_api=ServerApi('1'))
db = client["Blog-Flask-React"]
user_data = db["user_data"]

# Setup endpoints
app = Flask(__name__)
CORS(app)

# @app.route("/profile/<username>")
# def get_profile(username):
#     data = user_data.find_one({"username" : username})

#     if data == None:
#         abort(404)

#     response = dumps(data)
#     return response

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