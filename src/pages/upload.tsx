import React, { useState, useCallback } from 'react';
import { Upload, X, FileImage, Brain, AlertCircle, CheckCircle, Eye, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { NeuralBackground } from '@/components/neural-background';
import { ImageViewer } from '@/components/image-viewer';

export const UploadPage: React.FC = () => {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [analysisComplete, setAnalysisComplete] = useState(false);
  const [resultId, setResultId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [predictionResult, setPredictionResult] = useState<any>(null);
  const [backendHealthy, setBackendHealthy] = useState<boolean | null>(null);
  const API_BASE = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:5000' 
    : `${window.location.protocol}//${window.location.hostname}:5000`;

  // Check backend health on component mount
  React.useEffect(() => {
    const checkBackendHealth = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/health`, {
          method: 'GET',
          timeout: 5000,
        } as any);
        const data = await response.json();
        setBackendHealthy(response.ok && data.status === 'healthy');
      } catch (err) {
        setBackendHealthy(false);
        console.error('Backend health check failed:', err);
      }
    };
    
    checkBackendHealth();
  }, [API_BASE]);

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
        
        const reader = new FileReader();
        reader.onload = (event) => {
          setFilePreview(event.target?.result as string);
        };
        reader.readAsDataURL(droppedFile);
      }
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      
      const reader = new FileReader();
      reader.onload = (event) => {
        setFilePreview(event.target?.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const removeFile = () => {
    setFile(null);
    setFilePreview(null);
    setAnalysisComplete(false);
    setProgress(0);
    setResultId(null);
    setPredictionResult(null);
    setError(null);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setError(null);
    setUploading(true);
    setProgress(0);
    setAnalysisComplete(false);
    setPredictionResult(null);

    // Add timeout for 10 seconds
    const timeoutId = setTimeout(() => {
      setError('Analysis timeout - please try again with a smaller image');
      setUploading(false);
    }, 10000);

    try {
      await new Promise<void>((resolve, reject) => {
        const formData = new FormData();
        formData.append('file', file);

        const xhr = new XMLHttpRequest();
        xhr.timeout = 10000; // 10 second timeout
        
        xhr.open('POST', `${API_BASE}/api/upload`);
        
        // Progress tracking for upload
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) {
            const uploadPercent = Math.round((e.loaded / e.total) * 30);
            setProgress(uploadPercent);
          }
        };

        // Simulate processing progress
        let processingInterval: NodeJS.Timeout;
        
        xhr.onloadstart = () => {
          processingInterval = setInterval(() => {
            setProgress(prev => {
              if (prev < 85) return prev + 2;
              return prev;
            });
          }, 200);
        };

        xhr.onload = () => {
          clearInterval(processingInterval);
          clearTimeout(timeoutId);
          
          try {
            const response = JSON.parse(xhr.responseText);
            
            if (xhr.status >= 200 && xhr.status < 300) {
              // Store full prediction results
              setPredictionResult(response);
              setResultId(response.file_id);
              setProgress(100);
              setAnalysisComplete(true);
              setUploading(false);
              resolve();
            } else {
              setError(response.error || 'Analysis failed - please check your backend server');
              setUploading(false);
              reject(new Error(response.error || 'Analysis failed'));
            }
          } catch (err) {
            setError('Invalid response from server - please check backend connection');
            setUploading(false);
            reject(err);
          }
        };

        xhr.onerror = () => {
          clearInterval(processingInterval);
          clearTimeout(timeoutId);
          setError('Connection failed - please ensure backend server is running on port 5000');
          setUploading(false);
          reject(new Error('Network error'));
        };

        xhr.ontimeout = () => {
          clearInterval(processingInterval);
          setError('Request timeout - analysis took too long');
          setUploading(false);
          reject(new Error('Timeout'));
        };

        xhr.send(formData);
      });
    } catch (err) {
      clearTimeout(timeoutId);
      console.error('Analysis error:', err);
    }
  };

  return (
    <div className="relative min-h-screen pt-24">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="relative inline-block mb-6">
              <Brain className="w-20 h-20 mx-auto text-primary animate-float" />
              <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Upload MRI Scan
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Upload your brain MRI scan for AI-powered Alzheimer's disease analysis with our hybrid deep learning model
            </p>
            
            {/* Backend Status Indicator */}
            {backendHealthy !== null && (
              <div className="mt-6 flex justify-center">
                <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium ${
                  backendHealthy 
                    ? 'bg-green-500/10 text-green-400 border border-green-500/20' 
                    : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    backendHealthy ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                  }`} />
                  <span>
                    {backendHealthy ? 'AI Backend Online' : 'AI Backend Offline - Please start the backend server'}
                  </span>
                </div>
              </div>
            )}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-xl">
                  <Upload className="w-6 h-6 text-primary" />
                  <span>Neural Upload</span>
                </CardTitle>
                <CardDescription className="text-base">
                  Advanced AI analysis • Supported: DICOM, NIFTI, JPG, PNG
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-500 ${
                    dragActive
                      ? 'border-primary bg-primary/10 shadow-lg shadow-primary/20'
                      : 'border-card-border hover:border-primary/50 hover:bg-primary/5'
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
                    <div className="space-y-6">
                      <div className="relative">
                        <Upload className="w-16 h-16 mx-auto text-primary animate-float" />
                        <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full animate-pulse" />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                          Drop your MRI scan here
                        </h3>
                        <p className="text-muted-foreground mb-6">
                          AI analysis powered by hybrid CNN-LSTM networks
                        </p>
                        <Button variant="neural" className="px-8 py-3">
                          <Zap className="w-4 h-4 mr-2" />
                          Choose File
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg border border-primary/20">
                        <div className="flex items-center space-x-3">
                          <FileImage className="w-8 h-8 text-primary animate-pulse" />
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
                      className="w-full py-4 text-lg font-semibold"
                      onClick={handleAnalyze}
                    >
                      <Brain className="w-5 h-5 mr-3 animate-pulse" />
                      Analyze with AI
                    </Button>
                  </div>
                )}

                {uploading && (
                  <div className="mt-6 space-y-6">
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">AI Processing...</span>
                      <span className="text-primary font-bold">{progress}%</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                    <div className="text-center p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl">
                      <div className="inline-flex items-center space-x-3">
                        <Brain className="w-6 h-6 animate-neural-pulse text-primary" />
                        <div className="text-left">
                          <p className="font-semibold text-lg">
                            {progress < 30 && "Uploading scan..."}
                            {progress >= 30 && progress < 60 && "Preprocessing image..."}
                            {progress >= 60 && progress < 90 && "Deep learning analysis..."}
                            {progress >= 90 && "Finalizing results"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {analysisComplete && (
                  <Alert className="mt-6 border-success/50 bg-success/10 p-6">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <AlertDescription className="text-success text-lg font-semibold ml-2">
                      Neural analysis completed successfully!
                    </AlertDescription>
                  </Alert>
                )}

                {error && (
                  <Alert className="mt-6 border-destructive/50 bg-destructive/10">
                    <AlertCircle className="h-5 w-5 text-destructive" />
                    <AlertDescription className="text-destructive ml-2">
                      {error}
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>

            {filePreview ? (
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-xl">
                    <Eye className="w-6 h-6 text-secondary" />
                    <span>MRI Preview</span>
                  </CardTitle>
                  <CardDescription className="text-base">
                    Interactive preview with hover effects and zoom
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ImageViewer
                    src={filePreview}
                    alt="Uploaded MRI scan preview"
                    className="rounded-lg shadow-lg"
                  />
                </CardContent>
              </Card>
            ) : (
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-xl">
                    <AlertCircle className="w-6 h-6 text-secondary" />
                    <span>AI Analysis Guide</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-bold text-secondary">Requirements:</h4>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2 p-2 bg-card/20 rounded">
                        <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
                        <span className="text-sm">Brain MRI (T1, T2, FLAIR)</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {analysisComplete && predictionResult && (
            <div className="mt-8 space-y-6">
              {/* Quick Results Preview */}
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2 text-xl">
                    <Brain className="w-6 h-6 text-primary animate-pulse" />
                    <span>Quick Results Preview</span>
                  </CardTitle>
                  <CardDescription>
                    AI analysis completed in under 10 seconds • Full results available below
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-secondary">Prediction:</h4>
                      <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                        <p className="text-2xl font-bold text-primary">
                          {predictionResult.prediction || 'Processing...'}
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h4 className="font-semibold text-secondary">Confidence Scores:</h4>
                      <div className="space-y-2">
                        {predictionResult.confidence_scores && Object.entries(predictionResult.confidence_scores).map(([stage, confidence]: [string, any]) => (
                          <div key={stage} className="flex justify-between items-center">
                            <span className="text-sm">{stage}:</span>
                            <span className="font-semibold text-primary">
                              {(confidence * 100).toFixed(1)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  {predictionResult.severity_score && (
                    <div className="pt-4 border-t border-card-border">
                      <div className="flex justify-between items-center">
                        <span className="font-semibold">Severity Score:</span>
                        <span className="text-lg font-bold text-accent">
                          {predictionResult.severity_score}/10
                        </span>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="glass-card overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/5 to-accent/10 animate-pulse" />
                <CardHeader className="relative text-center">
                  <CardTitle className="text-3xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-bold">
                    🧠 Neural Analysis Complete
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-center relative">
                  <Button variant="neural" className="px-12 py-4 text-xl font-bold" asChild disabled={!resultId}>
                    <a href={resultId ? `/results?id=${resultId}` : '#'}>
                      <Eye className="w-6 h-6 mr-3" />
                      View Full Neural Analysis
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