from flask import Flask, render_template, request, jsonify
import joblib

app = Flask(__name__)
model = joblib.load("mad.pkl")


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    tv = float(data["tv"])
    radio = float(data["radio"])
    newspaper = float(data["newspaper"])
    prediction = model.predict([[tv, radio, newspaper]])
    return jsonify({"sales": prediction[0]})


if __name__ == "__main__":
    app.run(debug=True)
