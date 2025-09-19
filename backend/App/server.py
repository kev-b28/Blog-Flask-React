from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

incomes = [
    { 'description': 'salary', 'amount': 5000 }
]

@app.route("/profile")
def get_profile_data():
    print("received profile")
    return

@app.route("/test")
def test():
    return jsonify(incomes)

@app.route("/create_post", methods=["POST"])
def create_post():
    if request.method == "POST":
        text = request.get_json()["data"]
        print("Received: " + text)
        return "Post created"
    
    return "Error"