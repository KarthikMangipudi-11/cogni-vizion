import React, { useState, useCallback } from 'react';
import { Upload, X, FileImage, Brain, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { NeuralBackground } from '@/components/neural-background';

export const UploadPage: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [resultId, setResultId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const API_BASE = `${window.location.protocol}//${window.location.hostname}:5000`;

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile.type.startsWith('image/')) {
        setFile(droppedFile);
      }
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    setAnalysisComplete(false);
    setProgress(0);
    setResultId(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setError(null);
    setUploading(true);
    setProgress(0);
    setAnalysisComplete(false);

    await new Promise((r) => setTimeout(r, 100));

    await new Promise<void>((resolve, reject) => {
      const formData = new FormData();
      formData.append('file', file);

      const xhr = new XMLHttpRequest();
      xhr.open('POST', `${API_BASE}/api/upload`);
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const percent = Math.round((e.loaded / e.total) * 40);
          setProgress(percent);
        }
      };
      xhr.onload = () => {
        try {
          const resp = JSON.parse(xhr.responseText);
          if (xhr.status >= 200 && xhr.status < 300) {
            setProgress(80);
            setResultId(resp.file_id);
            setAnalysisComplete(true);
            setProgress(100);
            resolve();
          } else {
            setError(resp.error || 'Upload failed');
            setUploading(false);
            reject(new Error(resp.error || 'Upload failed'));
          }
        } catch (err) {
          setError('Invalid server response');
          setUploading(false);
          reject(err as any);
        }
      };
      xhr.onerror = () => {
        setError('Network error');
        setUploading(false);
        reject(new Error('Network error'));
      };

      xhr.send(formData);
    }).catch(() => {});
  };

  return (
    <div className="relative min-h-screen pt-24">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <Brain className="w-16 h-16 mx-auto text-primary mb-4 animate-float" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Upload MRI Scan
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Upload your brain MRI scan for AI-powered Alzheimer's disease analysis. 
              Our hybrid deep learning model will provide detailed insights within minutes.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Upload Area */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Upload className="w-5 h-5 text-primary" />
                  <span>Upload MRI Image</span>
                </CardTitle>
                <CardDescription>
                  Supported formats: DICOM, NIFTI, JPG, PNG (max 50MB)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
                    dragActive
                      ? 'border-primary bg-primary/5'
                      : 'border-card-border hover:border-primary/50'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  <input
                    type="file"
                    accept="image/*,.dcm,.nii,.nii.gz"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    disabled={uploading}
                  />
                  
                  {!file ? (
                    <div className="space-y-4">
                      <Upload className="w-12 h-12 mx-auto text-primary animate-float" />
                      <div>
                        <p className="text-lg font-semibold mb-2">
                          Drag & drop your MRI scan here
                        </p>
                        <p className="text-muted-foreground mb-4">
                          or click to browse files
                        </p>
                        <Button variant="neural" size="sm">
                          Choose File
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <FileImage className="w-8 h-8 text-primary" />
                          <div className="text-left">
                            <p className="font-medium">{file.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={removeFile}
                          disabled={uploading}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {file && !uploading && !analysisComplete && (
                  <div className="mt-6">
                    <Button 
                      variant="neural" 
                      className="w-full"
                      onClick={handleAnalyze}
                    >
                      <Brain className="w-4 h-4 mr-2" />
                      Start AI Analysis
                    </Button>
                  </div>
                )}

                {uploading && (
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Processing MRI...</span>
                      <span className="text-sm text-muted-foreground">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="text-center">
                      <div className="inline-flex items-center space-x-2 text-sm text-muted-foreground">
                        <Brain className="w-4 h-4 animate-neural-pulse" />
                        <span>
                          {progress < 30 && "Uploading scan..."}
                          {progress >= 30 && progress < 50 && "Preprocessing image..."}
                          {progress >= 50 && progress < 100 && "Running AI analysis..."}
                          {progress === 100 && "Analysis complete!"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {analysisComplete && (
                  <Alert className="mt-6 border-success/50 bg-success/10">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <AlertDescription className="text-success">
                      Analysis completed successfully! View your results below.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {/* Guidelines */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-secondary" />
                  <span>Guidelines</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-secondary">Image Requirements:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Brain MRI scan (T1, T2, or FLAIR)</li>
                    <li>• High resolution (minimum 256x256)</li>
                    <li>• Clear anatomical structures</li>
                    <li>• No motion artifacts</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-accent">Privacy & Security:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• All data encrypted in transit</li>
                    <li>• Images automatically deleted after analysis</li>
                    <li>• HIPAA compliant processing</li>
                    <li>• No personal data required</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Analysis Output:</h4>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li>• Disease stage classification</li>
                    <li>• Confidence scores per region</li>
                    <li>• Atrophy pattern analysis</li>
                    <li>• Risk assessment metrics</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {analysisComplete && (
            <div className="mt-8">
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="text-center text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Analysis Results Ready
                  </CardTitle>
                  <CardDescription className="text-center">
                    Your MRI scan has been processed successfully
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                    <Button variant="neural" size="lg" asChild disabled={!resultId}>
                      <a href={resultId ? `/results?id=${resultId}` : '#'} aria-disabled={!resultId}>
                        View Detailed Results
                      </a>
                    </Button>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};