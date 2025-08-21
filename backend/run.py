#!/usr/bin/env python3
"""
NeuroScan AI Backend Runner
Run this file to start the Flask application
"""

import os
import sys

# Add the backend directory to Python path
backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, backend_dir)

# Import and run the Flask app
from app import app

if __name__ == '__main__':
    print("=" * 50)
    print("🧠 NeuroScan AI Backend Starting...")
    print("=" * 50)
    print("📊 Loading AI Models...")
    print("🔬 Initializing Image Processors...")
    print("🌐 Starting Flask Server...")
    print("=" * 50)
    print("Backend will be available at: http://localhost:5000")
    print("API Health Check: http://localhost:5000/api/health")
    print("=" * 50)
    
    app.run(
        debug=True,
        host='0.0.0.0',
        port=5000,
        use_reloader=True
    )