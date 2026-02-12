import os
import random
import traceback
from flask import Flask, jsonify, send_file
from flask_cors import CORS

from generate_AI import create_ai_profile
from generate_real import create_real_profile

app = Flask(__name__)
CORS(app)  # Allow frontend to access API

DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
FACE_PATH = os.path.join(DATA_DIR, "face.jpg")


@app.route("/api/new-game", methods=["GET"])
def new_game():
    try:
        # Determine if AI or Real
        # For fairness, 50/50 chance
        is_ai = random.choice([True, False])
        
        print(f"Generating new game... Mode: {'AI' if is_ai else 'REAL'}")

        if is_ai:
            profile = create_ai_profile()
            mode = "ai"
        else:
            profile = create_real_profile()
            mode = "real"

        return jsonify({
            "type": mode,
            "profile": profile
        })

    except Exception as e:
        traceback.print_exc()
        return jsonify({"error": str(e)}), 500


@app.route("/api/image", methods=["GET"])
def get_image():
    if not os.path.exists(FACE_PATH):
        return jsonify({"error": "Image not found"}), 404
    return send_file(FACE_PATH, mimetype="image/jpeg")


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
