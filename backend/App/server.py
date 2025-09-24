from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

test_profile = {"posts" : [{"title" : "Test post 1", "content" : "Pretend this says something very important"},
                           {"title" : "Test post 2", "content" : "Pretend this says something very important"},
                           {"title" : "Test post 3", "content" : "Pretend this says something very important"}]}

@app.route("/profile")
def get_profile():
    response = jsonify(test_profile)
    return response

@app.route("/create_post", methods=["POST"])
def create_post():
    if request.method == "POST":
        text = request.get_json()["data"]
        print("Received: " + text)
        return "Post created"
    
    return "Error"