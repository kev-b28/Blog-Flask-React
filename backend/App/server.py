from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

incomes = [
    { 'description': 'salary', 'amount': 5000 }
]

@app.route("/test")
def test():
    return jsonify(incomes)