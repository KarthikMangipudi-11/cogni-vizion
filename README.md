# Cogni-Vizion (NeuroScan AI)

AI-assisted classification of Alzheimer's disease stages from brain MRI scans, with Grad-CAM heatmaps that highlight the regions influencing each prediction.

Upload a brain MRI (PNG/JPG, DICOM `.dcm`, or NIfTI `.nii` / `.nii.gz`) and the app returns a predicted stage with confidence scores and a visual explanation overlay.

## Predicted stages

- Normal
- Mild Cognitive Impairment (MCI)
- Moderate Dementia
- Severe Dementia

## How it works

1. **Upload** — the React frontend validates the file and sends it to the Flask API.
2. **Preprocessing** — the backend loads DICOM (pydicom), NIfTI (nibabel), or standard images (OpenCV), normalizes intensity, and resizes to 224×224.
3. **Inference** — a hybrid deep-learning model combines a VGG16 convolutional backbone (ImageNet-pretrained) with an attention mechanism and an LSTM layer over the spatial feature sequence, ending in a 4-class softmax (TensorFlow/Keras).
4. **Explainability** — Grad-CAM generates a heatmap overlay showing which regions of the scan most influenced the prediction.
5. **Results** — the UI shows the predicted stage, per-class confidence scores, and the highlighted scan.

## Tech stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn-ui, React Router, TanStack Query, Framer Motion
- **Backend:** Python, Flask, Flask-CORS
- **ML / imaging:** TensorFlow/Keras (VGG16 + Attention + LSTM), OpenCV, NumPy, nibabel, pydicom, scikit-learn, SciPy

## API

| Endpoint | Method | Description |
| --- | --- | --- |
| `/api/upload` | POST | Upload an MRI file; returns prediction, confidence scores, and image paths |
| `/api/results/<file_id>` | GET | Fetch stored results for an upload |
| `/api/image/<filename>` | GET | Serve original / Grad-CAM-highlighted images |
| `/api/health` | GET | Backend health check |

## Run locally

Frontend:

```bash
npm install
npm run dev
```

Backend:

```bash
cd backend
pip install -r requirements.txt
python app.py
```

The backend runs on `http://localhost:5000` by default.

## Project structure

```text
src/            React + TypeScript frontend (pages: home, upload, results, about)
backend/        Flask API and TensorFlow model (app.py)
public/         Static assets
```

## Disclaimer

Cogni-Vizion is a research/learning prototype. It is **not a medical device** and its predictions must not be used for clinical diagnosis. Always consult qualified medical professionals for diagnosis and treatment decisions.
