from flask import Flask, request, jsonify, send_file
from flask_cors import CORS
import os
import uuid
from werkzeug.utils import secure_filename
from model.alzheimer_model import AlzheimerModel
from utils.image_processor import ImageProcessor
import json

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
PROCESSED_FOLDER = 'processed'
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'dcm', 'nii', 'nii.gz'}

# Create directories
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(PROCESSED_FOLDER, exist_ok=True)

# Initialize model and processor
model = AlzheimerModel()
processor = ImageProcessor()

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@app.route('/api/upload', methods=['POST'])
def upload_file():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file provided'}), 400
        
        file = request.files['file']
        if file.filename == '' or not allowed_file(file.filename):
            return jsonify({'error': 'Invalid file format'}), 400
        
        # Generate unique filename
        file_id = str(uuid.uuid4())
        filename = secure_filename(file.filename)
        file_extension = filename.rsplit('.', 1)[1].lower()
        original_filename = f"{file_id}_original.{file_extension}"
        
        # Save original file
        original_path = os.path.join(UPLOAD_FOLDER, original_filename)
        file.save(original_path)
        
        # Process image for model input
        processed_image, normalized_image = processor.preprocess_mri(original_path)
        
        # Make prediction
        prediction_result = model.predict(processed_image)
        
        # Generate Grad-CAM heatmap
        heatmap_image = model.generate_gradcam(processed_image, normalized_image)
        
        # Save highlighted image
        # Generate enhanced heatmap overlay with saliency data
        gradcam_result = model.generate_gradcam(processed_image, normalized_image)
        
        if isinstance(gradcam_result, tuple):
            heatmap_image, saliency_data = gradcam_result
        else:
            heatmap_image = gradcam_result
            saliency_data = {}

        highlighted_filename = f"{file_id}_highlighted.png"
        highlighted_path = os.path.join(PROCESSED_FOLDER, highlighted_filename)
        processor.save_highlighted_image(heatmap_image, highlighted_path)
        
        # Add saliency data to results
        result = {
            'file_id': file_id,
            'original_image': f"/api/image/{file_id}_original.{file_extension}",
            'highlighted_image': f"/api/image/{file_id}_highlighted.png",
            'prediction': prediction_result['prediction'],
            'confidence_scores': prediction_result['confidence_scores'],
            'affected_regions': prediction_result['affected_regions'],
            'severity_score': prediction_result['severity_score'],
            'saliency_data': saliency_data
        }
        
        # Save results for later retrieval
        results_filename = f"{file_id}_results.json"
        results_path = os.path.join(PROCESSED_FOLDER, results_filename)
        with open(results_path, 'w') as f:
            json.dump(result, f)
        
        return jsonify(result)
        
    except Exception as e:
        return jsonify({'error': f'Processing failed: {str(e)}'}), 500

@app.route('/api/image/<filename>')
def get_image(filename):
    try:
        # Check uploads folder first
        upload_path = os.path.join(UPLOAD_FOLDER, filename)
        if os.path.exists(upload_path):
            return send_file(upload_path)
        
        # Check processed folder
        processed_path = os.path.join(PROCESSED_FOLDER, filename)
        if os.path.exists(processed_path):
            return send_file(processed_path)
        
        return jsonify({'error': 'Image not found'}), 404
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/results/<file_id>')
def get_results(file_id):
    try:
        results_filename = f"{file_id}_results.json"
        results_path = os.path.join(PROCESSED_FOLDER, results_filename)
        
        if not os.path.exists(results_path):
            return jsonify({'error': 'Results not found'}), 404
        
        with open(results_path, 'r') as f:
            results = json.load(f)
        
        return jsonify(results)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/health')
def health_check():
    return jsonify({
        'status': 'healthy',
        'model_loaded': model.is_loaded(),
        'version': '1.0.0'
    })

if __name__ == '__main__':
    print("Starting NeuroScan AI Backend...")
    print("Model loading may take a few moments...")
    app.run(debug=True, host='0.0.0.0', port=5000)