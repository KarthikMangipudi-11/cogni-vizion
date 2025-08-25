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

          {analysisComplete && (
            <div className="mt-8">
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
                      View Neural Analysis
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