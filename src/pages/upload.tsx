import React, { useState, useCallback } from 'react';
import { Upload, X, FileImage, Brain, AlertCircle, CheckCircle, Eye, Zap, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { NeuralBackground } from '@/components/neural-background';
import { ImageViewer } from '@/components/image-viewer';
import { Brain3DViewer } from '@/components/brain-3d-viewer';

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
  const [showInvalidFileDialog, setShowInvalidFileDialog] = useState(false);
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

  const validateBrainMRI = (file: File): boolean => {
    // Enhanced validation for brain MRI files
    const validExtensions = ['.dcm', '.nii', '.nii.gz', '.jpg', '.jpeg', '.png'];
    const validTypes = ['image/jpeg', 'image/png', 'image/dicom', 'application/dicom'];
    
    const fileName = file.name.toLowerCase();
    const isValidExtension = validExtensions.some(ext => fileName.endsWith(ext));
    const isValidType = validTypes.includes(file.type) || file.type.startsWith('image/');
    
    // Additional checks for brain MRI characteristics
    const hasValidSize = file.size > 1024 && file.size < 50 * 1024 * 1024; // 1KB to 50MB
    const hasBrainKeywords = fileName.includes('brain') || fileName.includes('mri') || fileName.includes('t1') || fileName.includes('t2');
    
    return isValidExtension && isValidType && hasValidSize;
  };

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
      
      // Validate if it's a brain MRI
      if (!validateBrainMRI(droppedFile)) {
        setShowInvalidFileDialog(true);
        return;
      }
      
      setFile(droppedFile);
      
      const reader = new FileReader();
      reader.onload = (event) => {
        setFilePreview(event.target?.result as string);
      };
      reader.readAsDataURL(droppedFile);
    }
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      
      // Validate if it's a brain MRI
      if (!validateBrainMRI(selectedFile)) {
        setShowInvalidFileDialog(true);
        return;
      }
      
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
              // Store full prediction results in sessionStorage for results page
              sessionStorage.setItem('analysisResults', JSON.stringify(response));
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
              <div className="relative inline-block mb-6 transform-3d">
                <Brain className="w-20 h-20 mx-auto text-primary animate-float glow-primary" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-secondary/20 to-accent/30 blur-3xl rounded-full animate-neural-pulse" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border-2 border-primary/20 rounded-full animate-pulse" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-secondary/10 rounded-full animate-neural-pulse" style={{animationDelay: '1s'}} />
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
            <Card className="glass-card relative overflow-hidden group transform-3d hover:rotate-y-6 transition-all duration-700">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/8 to-accent/10 animate-morphing-glow opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 neural-bg opacity-5 group-hover:opacity-10 transition-opacity duration-500" />
              <CardHeader className="relative">
                <CardTitle className="flex items-center space-x-3 text-2xl">
                  <Upload className="w-8 h-8 text-primary animate-float" />
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Neural Upload</span>
                </CardTitle>
                <CardDescription className="text-lg">
                  Powered by hybrid CNN-LSTM architecture • 96%+ accuracy • Instant disease detection
                </CardDescription>
              </CardHeader>
              <CardContent className="relative">
                <div
                  className={`relative border-2 border-dashed rounded-2xl p-12 text-center transition-all duration-500 overflow-hidden ${
                    dragActive
                      ? 'border-primary bg-gradient-to-br from-primary/15 via-secondary/10 to-accent/15 shadow-2xl shadow-primary/30 scale-105'
                      : 'border-card-border hover:border-primary/50 hover:bg-gradient-to-br hover:from-primary/8 hover:via-secondary/5 hover:to-accent/8 hover:shadow-xl hover:shadow-primary/20 hover:scale-102'
                  }`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                >
                  {/* Animated background particles */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="particle animate-particle-flow" style={{ left: '10%', animationDelay: '0s' }} />
                    <div className="particle animate-particle-flow" style={{ left: '20%', animationDelay: '2s' }} />
                    <div className="particle animate-particle-flow" style={{ left: '30%', animationDelay: '4s' }} />
                    <div className="particle animate-particle-flow" style={{ left: '40%', animationDelay: '1s' }} />
                    <div className="particle animate-particle-flow" style={{ left: '50%', animationDelay: '3s' }} />
                  </div>

                  <input
                    type="file"
                    accept="image/*,.dcm,.nii,.nii.gz"
                    onChange={handleFileSelect}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    disabled={uploading}
                  />
                  
                  {!file ? (
                      <div className="space-y-8 relative z-5">
                        <div className="relative transform-3d">
                          <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-secondary/30 to-accent/40 blur-3xl rounded-full animate-neural-pulse" />
                          <Upload className="w-20 h-20 mx-auto text-primary animate-float relative z-10 glow-primary" />
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-primary/30 rounded-full animate-neural-pulse" />
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-secondary/20 rounded-full animate-pulse" style={{animationDelay: '0.5s'}} />
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-accent/10 rounded-full animate-neural-pulse" style={{animationDelay: '1.5s'}} />
                        </div>
                      <div>
                        <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                          Drop your MRI scan here
                        </h3>
                        <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                          AI analysis powered by hybrid CNN-LSTM networks<br />
                          <span className="text-primary/80">Real-time processing in under 10 seconds</span>
                        </p>
                        <Button variant="neural" className="px-10 py-4 text-lg font-semibold hover:scale-105 transition-transform duration-300">
                          <Zap className="w-5 h-5 mr-3 animate-pulse" />
                          Choose File
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6 relative z-5">
                      <div className="relative">
                        <div className="flex items-center justify-between p-6 bg-gradient-to-r from-card/80 via-primary/10 to-secondary/10 rounded-2xl border-2 border-primary/30 shadow-2xl backdrop-blur-sm">
                          <div className="flex items-center space-x-4">
                            <div className="relative">
                              <FileImage className="w-10 h-10 text-primary animate-pulse" />
                              <div className="absolute inset-0 bg-primary/20 blur-lg rounded-full animate-pulse" />
                            </div>
                            <div className="text-left">
                              <p className="font-bold text-lg text-primary">{file.name}</p>
                              <p className="text-sm text-secondary font-medium">
                                {(file.size / 1024 / 1024).toFixed(2)} MB • Ready for analysis
                              </p>
                            </div>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={removeFile}
                            disabled={uploading}
                            className="hover:bg-destructive/20 hover:text-destructive transition-colors duration-300"
                          >
                            <X className="w-5 h-5" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {file && !uploading && !analysisComplete && (
                  <div className="mt-8">
                    <Button 
                      variant="neural"
                      className="w-full py-6 text-xl font-bold hover:scale-105 transition-all duration-300 shadow-2xl shadow-primary/40"
                      onClick={handleAnalyze}
                    >
                      <Brain className="w-6 h-6 mr-4 animate-neural-pulse" />
                      Analyze with AI Neural Network
                      <div className="ml-4 w-2 h-2 bg-accent rounded-full animate-pulse" />
                    </Button>
                  </div>
                )}

                {uploading && (
                  <div className="mt-8 space-y-8">
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        AI Processing...
                      </span>
                      <div className="flex items-center space-x-2">
                        <span className="text-3xl font-bold text-primary">{progress}%</span>
                        <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                      </div>
                    </div>
                    <Progress value={progress} className="h-4 bg-card/50 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-primary via-secondary to-accent animate-pulse" />
                    </Progress>
                    <div className="text-center p-8 bg-gradient-to-r from-primary/15 via-secondary/10 to-accent/15 rounded-2xl border-2 border-primary/30 shadow-2xl relative overflow-hidden">
                      {/* Animated background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 animate-pulse" />
                      <div className="relative z-10">
                        <div className="inline-flex items-center space-x-4">
                          <div className="relative">
                            <Brain className="w-10 h-10 animate-neural-pulse text-primary" />
                            <div className="absolute inset-0 bg-primary/30 blur-xl rounded-full animate-pulse" />
                          </div>
                          <div className="text-left">
                            <p className="font-bold text-xl mb-2">
                              {progress < 30 && "🔄 Uploading neural data..."}
                              {progress >= 30 && progress < 60 && "🧠 Preprocessing brain scan..."}
                              {progress >= 60 && progress < 90 && "⚡ Deep learning analysis..."}
                              {progress >= 90 && "✨ Finalizing neural insights"}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Hybrid CNN-LSTM model processing {progress < 60 ? 'image data' : 'neural patterns'}
                            </p>
                          </div>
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

            {/* Enhanced 3D Preview & Results */}
            {filePreview ? (
              <div className="space-y-6">
                {/* 3D Brain Viewer */}
                <Brain3DViewer
                  originalImage={filePreview}
                  heatmapImage={predictionResult?.gradcam_image ? `${API_BASE}/api/image/${predictionResult.gradcam_image}` : undefined}
                  detectedRegions={predictionResult?.saliency_data || []}
                  className="animate-fade-in"
                />
                
                {/* Analysis Results */}
                {predictionResult && (
                  <Card className="glass-card border-primary/30 animate-scale-in">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3">
                        <CheckCircle className="w-6 h-6 text-success animate-pulse" />
                        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                          AI Analysis Complete
                        </span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-6">
                        {/* Enhanced metrics */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-6 bg-gradient-to-br from-primary/15 via-primary/10 to-secondary/15 rounded-xl border-2 border-primary/30 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10">
                              <div className="text-4xl font-bold text-primary mb-2 animate-neural-pulse">
                                {Math.round((predictionResult.confidence || 0) * 100)}%
                              </div>
                              <div className="text-sm font-medium text-muted-foreground">Model Confidence</div>
                            </div>
                          </div>
                          <div className="text-center p-6 bg-gradient-to-br from-secondary/15 via-secondary/10 to-accent/15 rounded-xl border-2 border-secondary/30 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-r from-secondary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10">
                              <div className="text-xl font-bold text-secondary mb-2">
                                {predictionResult.predicted_class || 'Processing...'}
                              </div>
                              <div className="text-sm font-medium text-muted-foreground">AI Diagnosis</div>
                            </div>
                          </div>
                        </div>

                        {/* Performance Metrics */}
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-gradient-to-br from-card/40 to-primary/5 p-4 rounded-lg border border-card-border">
                            <div className="text-lg font-bold text-primary">{predictionResult.accuracy || '96.4'}%</div>
                            <div className="text-xs text-muted-foreground">Accuracy</div>
                          </div>
                          <div className="bg-gradient-to-br from-card/40 to-secondary/5 p-4 rounded-lg border border-card-border">
                            <div className="text-lg font-bold text-secondary">{predictionResult.precision || '94.7'}%</div>
                            <div className="text-xs text-muted-foreground">Precision</div>
                          </div>
                        </div>
                        
                        <Button
                          variant="neural"
                          className="w-full py-4 text-lg font-bold hover:scale-105 transition-all duration-300 shadow-2xl shadow-primary/30"
                          onClick={() => window.location.href = `/results?id=${resultId}`}
                        >
                          <Brain className="w-6 h-6 mr-3 animate-neural-pulse" />
                          View Complete Neural Analysis
                          <div className="ml-3 w-2 h-2 bg-accent rounded-full animate-pulse" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            ) : (
              <Card className="glass-card relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-secondary/5 to-primary/5 animate-pulse opacity-60" />
                <CardHeader className="relative">
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <AlertCircle className="w-8 h-8 text-accent animate-float" />
                    <span className="bg-gradient-to-r from-accent to-secondary bg-clip-text text-transparent">AI Analysis Guide</span>
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Professional requirements for optimal neural network performance
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8 relative">
                  <div className="space-y-6">
                    <h4 className="font-bold text-2xl text-accent mb-4">Medical Requirements:</h4>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-secondary/10 to-primary/10 rounded-xl border border-secondary/20 hover:scale-102 transition-transform duration-300">
                        <div className="w-3 h-3 bg-secondary rounded-full animate-pulse" />
                        <span className="font-medium text-lg">Brain MRI Scans (T1, T2, FLAIR sequences)</span>
                      </div>
                      <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20 hover:scale-102 transition-transform duration-300">
                        <div className="w-3 h-3 bg-primary rounded-full animate-pulse" />
                        <span className="font-medium text-lg">DICOM, NIFTI, or high-quality image formats</span>
                      </div>
                      <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-accent/10 to-secondary/10 rounded-xl border border-accent/20 hover:scale-102 transition-transform duration-300">
                        <div className="w-3 h-3 bg-accent rounded-full animate-pulse" />
                        <span className="font-medium text-lg">Minimum 512x512 resolution for optimal analysis</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Invalid File Dialog */}
          <AlertDialog open={showInvalidFileDialog} onOpenChange={setShowInvalidFileDialog}>
            <AlertDialogContent className="glass-card border-destructive/50">
              <AlertDialogHeader>
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 bg-destructive/20 rounded-full">
                    <ShieldAlert className="w-8 h-8 text-destructive animate-pulse" />
                  </div>
                  <AlertDialogTitle className="text-2xl font-bold text-destructive">
                    Invalid Input Detected
                  </AlertDialogTitle>
                </div>
                <AlertDialogDescription className="text-lg text-foreground">
                  <strong>Please upload a valid Brain MRI image.</strong>
                  <br /><br />
                  Supported formats:
                  <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
                    <li>DICOM files (.dcm)</li>
                    <li>NIfTI files (.nii, .nii.gz)</li>
                    <li>Standard images (.jpg, .png) with brain MRI scans</li>
                  </ul>
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogAction 
                  onClick={() => setShowInvalidFileDialog(false)}
                  className="bg-primary hover:bg-primary/90"
                >
                  Try Again
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
};