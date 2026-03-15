import React, { useState, useCallback } from 'react';
import { Upload, X, Brain, CheckCircle, AlertCircle, ShieldAlert, FileImage, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { NeuralBackground } from '@/components/neural-background';
import { PageTransition } from '@/components/page-transition';
import { FloatingOrb } from '@/components/floating-orb';
import { TiltCard } from '@/components/tilt-card';
import { PerspectiveGrid } from '@/components/perspective-grid';
import { Floating3DElement } from '@/components/floating-3d-element';
import { HolographicBadge } from '@/components/holographic-badge';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';

export const UploadPage: React.FC = () => {
  const navigate = useNavigate();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [showInvalidDialog, setShowInvalidDialog] = useState(false);

  const validateBrainImage = (file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      const name = file.name.toLowerCase();
      const brainKeywords = ['brain', 'mri', 'scan', 'ct', 'neuro', 'alzheimer', 'dementia', 'cortex', 'cerebr'];
      const hasBrainKeyword = brainKeywords.some(k => name.includes(k));
      const medicalFormats = ['.dcm', '.nii', '.nii.gz'];
      const isMedicalFormat = medicalFormats.some(ext => name.endsWith(ext));
      if (isMedicalFormat || hasBrainKeyword) { resolve(true); return; }
      if (file.type.startsWith('image/')) {
        const img = new Image();
        const url = URL.createObjectURL(file);
        img.onload = () => {
          const canvas = document.createElement('canvas');
          const ctx = canvas.getContext('2d');
          if (!ctx) { resolve(true); return; }
          canvas.width = Math.min(img.width, 200);
          canvas.height = Math.min(img.height, 200);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;
          let grayscalePixels = 0;
          let darkPixels = 0;
          const totalPixels = data.length / 4;
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i+1], b = data[i+2];
            if (Math.abs(r - g) < 30 && Math.abs(g - b) < 30 && Math.abs(r - b) < 30) grayscalePixels++;
            if (r < 40 && g < 40 && b < 40) darkPixels++;
          }
          const grayscaleRatio = grayscalePixels / totalPixels;
          const darkRatio = darkPixels / totalPixels;
          const isMRILike = grayscaleRatio > 0.7 && darkRatio > 0.15;
          URL.revokeObjectURL(url);
          resolve(isMRILike);
        };
        img.onerror = () => { URL.revokeObjectURL(url); resolve(true); };
        img.src = url;
      } else { resolve(true); }
    });
  };

  const processFile = async (selectedFile: File) => {
    const isValid = await validateBrainImage(selectedFile);
    if (!isValid) { setShowInvalidDialog(true); return; }
    setFile(selectedFile);
    const reader = new FileReader();
    reader.onload = (event) => { setFilePreview(event.target?.result as string); };
    reader.readAsDataURL(selectedFile);
  };

  const API_BASE = process.env.NODE_ENV === 'development'
    ? 'http://localhost:5000'
    : `${window.location.protocol}//${window.location.hostname}:5000`;

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) processFile(e.dataTransfer.files[0]);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) processFile(e.target.files[0]);
  };

  const removeFile = () => { setFile(null); setFilePreview(null); setProgress(0); setError(null); };

  const handleAnalyze = async () => {
    if (!file) return;
    setError(null);
    setUploading(true);
    setProgress(0);
    const timeoutId = setTimeout(() => { setError('Analysis timeout - please try again'); setUploading(false); }, 10000);
    try {
      await new Promise<void>((resolve, reject) => {
        const formData = new FormData();
        formData.append('file', file);
        const xhr = new XMLHttpRequest();
        xhr.timeout = 10000;
        xhr.open('POST', `${API_BASE}/api/upload`);
        xhr.upload.onprogress = (e) => {
          if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 30));
        };
        let processingInterval: NodeJS.Timeout;
        xhr.onloadstart = () => {
          processingInterval = setInterval(() => {
            setProgress(prev => prev < 85 ? prev + 2 : prev);
          }, 200);
        };
        xhr.onload = () => {
          clearInterval(processingInterval);
          clearTimeout(timeoutId);
          try {
            const response = JSON.parse(xhr.responseText);
            if (xhr.status >= 200 && xhr.status < 300) {
              sessionStorage.setItem('analysisResults', JSON.stringify(response));
              setProgress(100);
              setUploading(false);
              navigate(`/results?id=${response.file_id}`);
              resolve();
            } else {
              setError(response.error || 'Analysis failed');
              setUploading(false);
              reject(new Error(response.error));
            }
          } catch (err) { setError('Invalid response from server'); setUploading(false); reject(err); }
        };
        xhr.onerror = () => { clearInterval(processingInterval); clearTimeout(timeoutId); setError('Connection failed - please ensure backend server is running'); setUploading(false); reject(new Error('Network error')); };
        xhr.ontimeout = () => { clearInterval(processingInterval); setError('Request timeout'); setUploading(false); reject(new Error('Timeout')); };
        xhr.send(formData);
      });
    } catch (err) { clearTimeout(timeoutId); console.error('Analysis error:', err); }
  };

  const progressLabel = progress < 30 ? "Uploading scan..." : progress < 60 ? "Preprocessing image..." : progress < 90 ? "AI analysis in progress..." : "Finalizing results...";

  return (
    <PageTransition>
      <div className="relative h-screen overflow-hidden pt-16">
        <NeuralBackground />
        <PerspectiveGrid />
        <FloatingOrb color="primary" size={400} top="10%" right="-10%" />
        <FloatingOrb color="accent" size={300} bottom="5%" left="-5%" delay={2} />

        <div className="relative z-20 container mx-auto px-6 h-[calc(100vh-4rem)] flex items-center">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-2 gap-6 h-[calc(100vh-8rem)]">

              {/* LEFT: Upload */}
              <motion.div
                initial={{ opacity: 0, x: -40, rotateY: 8 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.7, type: 'spring', stiffness: 100 }}
                style={{ perspective: '1200px' }}
              >
                <TiltCard glowColor="217 91% 60%" tiltAmount={8} scale={1.02}>
                  <Card className="glass-card p-8 h-full flex flex-col justify-center group">
                    <div className="absolute -top-16 -left-16 w-48 h-48 rounded-full bg-primary/5 blur-3xl group-hover:bg-primary/10 transition-all duration-700" />
                    <div className="space-y-6 relative z-10">
                      <div>
                        <HolographicBadge className="mb-4">
                          <Cpu className="w-3.5 h-3.5 text-primary" />
                          <span className="text-xs font-medium text-primary">AI-Powered Analysis</span>
                        </HolographicBadge>
                        <h1 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                        >
                          Upload MRI Scan
                        </h1>
                        <p className="text-muted-foreground">
                          Upload a brain MRI scan for instant AI-powered Alzheimer's disease analysis with detailed heatmap visualization.
                        </p>
                      </div>

                      {/* Drop Zone */}
                      <motion.div
                        whileHover={{
                          scale: 1.02,
                          rotateX: 2,
                          rotateY: -1,
                          boxShadow: '0 15px 40px hsl(217 91% 60% / 0.15), 0 0 60px hsl(217 91% 60% / 0.05)',
                        }}
                        style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
                        className={`relative border-2 border-dashed rounded-2xl p-10 text-center transition-all duration-300 ${
                          dragActive
                            ? 'border-primary bg-primary/10 scale-[1.02] shadow-[0_0_40px_hsl(var(--primary)/0.2)]'
                            : 'border-border/50 hover:border-primary/40 hover:bg-primary/5'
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
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          disabled={uploading}
                        />

                        <AnimatePresence mode="wait">
                          {!file ? (
                            <motion.div
                              key="empty"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              exit={{ opacity: 0 }}
                              className="space-y-3"
                            >
                              <Floating3DElement duration={4} rotateRange={8}>
                                <FileImage className="w-14 h-14 mx-auto text-primary/60" style={{ transform: 'translateZ(10px)' }} />
                              </Floating3DElement>
                              <h3 className="text-lg font-semibold" style={{ transform: 'translateZ(5px)' }}>Drop your MRI scan here</h3>
                              <p className="text-sm text-muted-foreground">or click to browse files</p>
                              <div className="flex items-center justify-center gap-2 pt-2">
                                {['DICOM', 'NIfTI', 'PNG', 'JPG'].map((fmt) => (
                                  <motion.span
                                    key={fmt}
                                    whileHover={{ scale: 1.15, y: -4, rotateY: 10 }}
                                    style={{ perspective: '400px', transformStyle: 'preserve-3d' }}
                                    className="text-[10px] px-3 py-1.5 rounded-full bg-muted/50 text-muted-foreground font-medium cursor-default
                                      border border-border/30 shadow-[0_2px_8px_hsla(0,0%,0%,0.2)]"
                                  >
                                    {fmt}
                                  </motion.span>
                                ))}
                              </div>
                            </motion.div>
                          ) : (
                            <motion.div
                              key="file"
                              initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
                              animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                              exit={{ opacity: 0 }}
                              className="flex items-center justify-between p-3 bg-primary/10 rounded-xl border border-primary/20
                                shadow-[0_4px_16px_hsl(var(--primary)/0.1)]"
                            >
                              <div className="flex items-center gap-3">
                                <CheckCircle className="w-5 h-5 text-primary" />
                                <div className="text-left">
                                  <p className="font-semibold text-sm">{file.name}</p>
                                  <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                              </div>
                              <Button variant="ghost" size="icon" onClick={removeFile} disabled={uploading} className="hover:bg-destructive/20">
                                <X className="w-4 h-4" />
                              </Button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>

                      {/* Analyze Button */}
                      <AnimatePresence>
                        {file && !uploading && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, rotateX: -5 }}
                            animate={{ opacity: 1, y: 0, rotateX: 0 }}
                            exit={{ opacity: 0 }}
                            whileHover={{ scale: 1.02, rotateX: 3 }}
                            style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
                          >
                            <Button variant="neural" size="lg" className="w-full" onClick={handleAnalyze}>
                              <Brain className="w-5 h-5 mr-2" />
                              Analyze with AI
                            </Button>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Progress */}
                      <AnimatePresence>
                        {uploading && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="space-y-3 p-4 rounded-xl bg-muted/20 border border-border/30
                              shadow-[0_4px_16px_hsla(0,0%,0%,0.2),0_0_30px_hsl(var(--primary)/0.05)]"
                          >
                            <div className="flex items-center justify-between text-sm">
                              <span className="font-medium">{progressLabel}</span>
                              <span className="text-primary font-bold">{progress}%</span>
                            </div>
                            <Progress value={progress} className="h-2" />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {error && (
                        <Alert className="border-destructive/30 bg-destructive/10">
                          <AlertCircle className="h-4 w-4 text-destructive" />
                          <AlertDescription className="text-destructive ml-2">{error}</AlertDescription>
                        </Alert>
                      )}
                    </div>
                  </Card>
                </TiltCard>
              </motion.div>

              {/* RIGHT: Preview */}
              <motion.div
                initial={{ opacity: 0, x: 40, rotateY: -8 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 0.7, delay: 0.15, type: 'spring', stiffness: 100 }}
                style={{ perspective: '1200px' }}
              >
                <TiltCard glowColor="178 100% 40%" tiltAmount={8} scale={1.02}>
                  <Card className="glass-card p-8 h-full flex flex-col justify-center items-center group">
                    <div className="absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-secondary/5 blur-3xl group-hover:bg-secondary/10 transition-all duration-700" />
                    <AnimatePresence mode="wait">
                      {filePreview ? (
                        <motion.div
                          key="preview"
                          initial={{ opacity: 0, scale: 0.85, rotateY: -10 }}
                          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ type: 'spring', stiffness: 120 }}
                          className="w-full space-y-4 relative z-10"
                        >
                          <h2 className="text-2xl font-bold text-center" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            MRI Preview
                          </h2>
                          <motion.div
                            whileHover={{ scale: 1.03, rotateY: 3 }}
                            style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
                            className="relative rounded-2xl overflow-hidden border border-primary/20
                              shadow-[0_12px_50px_hsla(217,91%,60%,0.15),0_0_40px_hsla(217,91%,60%,0.05)]"
                          >
                            <img src={filePreview} alt="MRI Preview" className="w-full h-auto" />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent pointer-events-none" />
                          </motion.div>
                          <p className="text-center text-sm text-muted-foreground">Ready for AI analysis</p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="empty"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="text-center space-y-4 relative z-10"
                        >
                          <Floating3DElement duration={8} rotateRange={25}>
                            <div
                              className="w-28 h-28 mx-auto rounded-2xl bg-gradient-to-br from-muted/20 via-primary/5 to-muted/20 
                                flex items-center justify-center border border-border/30
                                shadow-[0_8px_32px_hsla(0,0%,0%,0.3),0_0_40px_hsl(var(--primary)/0.05)]"
                              style={{ transformStyle: 'preserve-3d' }}
                            >
                              <Brain className="w-12 h-12 text-muted-foreground/40" style={{ transform: 'translateZ(15px)' }} />
                            </div>
                          </Floating3DElement>
                          <h2 className="text-xl font-bold text-muted-foreground">No scan selected</h2>
                          <p className="text-sm text-muted-foreground/60">Upload an MRI scan to see preview</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Card>
                </TiltCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Invalid Image Dialog */}
      <AlertDialog open={showInvalidDialog} onOpenChange={setShowInvalidDialog}>
        <AlertDialogContent className="glass-card border-destructive/30">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="w-5 h-5" />
              Invalid Image Detected
            </AlertDialogTitle>
            <AlertDialogDescription>
              The uploaded image does not appear to be a brain MRI scan. Please upload a valid grayscale brain MRI image for accurate analysis.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowInvalidDialog(false)}>
              Try Again
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </PageTransition>
  );
};
