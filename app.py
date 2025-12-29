from flask import Flask, render_template, request, jsonify
import os
# from PyPDF2 import PdfReader # Uncomment when installed

app = Flask(__name__, static_folder='.', template_folder='.')

@app.route('/')
def home():
    return "Please open index.html directly or configure templates properly."

@app.route('/api/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400
    
    file = request.files['file']
    
    if file.filename == '':
        return jsonify({'error': 'No selected file'}), 400

    if file:
        # Save file logic here
        # filename = secure_filename(file.filename)
        # file.save(os.path.join(app.config['UPLOAD_FOLDER'], filename))
        
        # Simulation of Python processing
        response_data = {
            "message": "File received by Python Backend",
            "filename": file.filename,
            "summary": "ملخص تم معالجته بواسطة بيثون (Python Backend)",
            "explanation": "تم تحليل هذا الملف باستخدام خوارزميات بيثون المتقدمة.",
            "quiz": [
                {"q": "هل تعمل الخلفية البرمجية؟", "options": ["نعم", "لا"], "a": "نعم"}
            ],
            "flashcards": [
                {"q": "Backend", "a": "The server-side logic handling data processing."},
                {"q": "Flask", "a": "A lightweight WSGI web application framework in Python."},
                {"q": "JSON", "a": "Standard text-based format for representing structured data."}
            ]
        }
        return jsonify(response_data)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
