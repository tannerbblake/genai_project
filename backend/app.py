from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import shutil
import random
import string
from dotenv import load_dotenv
load_dotenv()
from google import genai
from PIL import Image
from io import BytesIO
client = genai.Client()

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"
RESULTS_FOLDER = "results"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(RESULTS_FOLDER, exist_ok=True)

@app.route("/")
def home():
    return jsonify({"message": "Flask backend is running!"})

@app.route("/uploads/<filename>")
def uploaded_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename)

@app.route("/results/<filename>")
def results_file(filename):
    return send_from_directory(RESULTS_FOLDER, filename)

@app.route("/api/upload", methods=["POST"])
def upload():
    if "photo1" not in request.files or "photo2" not in request.files:
        return jsonify({"error": "Missing files"}), 400

    
    photo1 = request.files["photo1"]
    photo2 = request.files["photo2"]

    photo1.save(os.path.join(UPLOAD_FOLDER, photo1.filename))
    photo2.save(os.path.join(UPLOAD_FOLDER, photo2.filename))

    prompt = """Make me wear this piece of clothing. Leave the background unchanged. Do not change orientation of image."""
    image1 = Image.open(os.path.join(UPLOAD_FOLDER, photo1.filename))
    image2 = Image.open(os.path.join(UPLOAD_FOLDER, photo2.filename))

    response = client.models.generate_content(
        model="gemini-2.5-flash-image-preview",
        contents=[prompt,image1,image2]
    )
    
    result_name = ''.join(random.choice(string.ascii_letters + string.digits) for _ in range(6))

    for part in response.candidates[0].content.parts:
        if part.inline_data is not None:
            image = Image.open(BytesIO(part.inline_data.data))
            image.save("results/result.png")
            image.save(f"results/{result_name}.png")
            return jsonify({
                "message": "Files uploaded successfully!",
                "photo_url": f"/results/{result_name}.png"
            })
        
    return jsonify({"error": "Generation Failed"}), 400

if __name__ == "__main__":
    app.run(debug=True, port=5050)
