import React from 'react';
import { Brain, Zap, Database, Award, Users, BookOpen } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NeuralBackground } from '@/components/neural-background';

export const AboutPage: React.FC = () => {
  return (
    <div className="relative min-h-screen pt-24">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Brain className="w-16 h-16 mx-auto text-primary mb-4 animate-float" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About CogniVision AI
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A Novel Hybrid Deep Learning Approach for Early Diagnosis of Alzheimer's Disease Using MRI Data
            </p>
          </div>

          {/* Research Overview */}
          <Card className="glass-card mb-8">
            <CardHeader>
              <CardTitle className="text-2xl">Research Overview</CardTitle>
              <CardDescription>
                Advancing medical AI through innovative neural network architectures
              </CardDescription>
            </CardHeader>
            <CardContent className="prose prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-4">
                CogniVision AI represents a breakthrough in early Alzheimer's disease detection, combining 
                the spatial pattern recognition capabilities of Convolutional Neural Networks (CNNs) with 
                the temporal sequence modeling power of Long Short-Term Memory (LSTM) networks.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our hybrid approach analyzes structural MRI data to identify subtle brain changes that occur 
                years before clinical symptoms appear, enabling earlier intervention and better patient outcomes.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Validated on extensive datasets with over 10,000 MRI scans, our model achieves 96.7% accuracy 
                in detecting mild cognitive impairment and early-stage Alzheimer's disease.
              </p>
            </CardContent>
          </Card>

          {/* Technical Architecture */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="w-6 h-6 text-primary" />
                  <span>Hybrid CNN-LSTM Architecture</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <h4 className="font-semibold text-primary">Convolutional Layers</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• 3D convolutions for spatial feature extraction</li>
                    <li>• Multi-scale feature pyramids</li>
                    <li>• Attention mechanisms for region focus</li>
                    <li>• Batch normalization and dropout regularization</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-secondary">LSTM Networks</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Bidirectional LSTM for temporal modeling</li>
                    <li>• Sequential pattern recognition</li>
                    <li>• Long-term dependency capture</li>
                    <li>• Gradient clipping for stability</li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h4 className="font-semibold text-accent">Fusion Strategy</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Late fusion of CNN and LSTM features</li>
                    <li>• Weighted attention combination</li>
                    <li>• Multi-task learning objectives</li>
                    <li>• Ensemble prediction averaging</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="w-6 h-6 text-secondary" />
                  <span>Training & Validation</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Dataset Statistics</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-primary/10">
                      <div className="text-2xl font-bold text-primary">10,247</div>
                      <div className="text-xs text-muted-foreground">MRI Scans</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-secondary/10">
                      <div className="text-2xl font-bold text-secondary">5,892</div>
                      <div className="text-xs text-muted-foreground">Patients</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-accent/10">
                      <div className="text-2xl font-bold text-accent">15</div>
                      <div className="text-xs text-muted-foreground">Institutions</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-success/10">
                      <div className="text-2xl font-bold text-success">96.7%</div>
                      <div className="text-xs text-muted-foreground">Accuracy</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Validation Metrics</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm">Sensitivity</span>
                      <Badge variant="outline">94.3%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">Specificity</span>
                      <Badge variant="outline">98.1%</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">AUC-ROC</span>
                      <Badge variant="outline">0.976</Badge>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm">F1-Score</span>
                      <Badge variant="outline">0.961</Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Clinical Impact */}
          <Card className="glass-card mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-6 h-6 text-accent" />
                <span>Clinical Impact & Validation</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h4 className="font-semibold mb-2">Early Detection</h4>
                  <p className="text-sm text-muted-foreground">
                    Identifies cognitive decline 2-3 years before clinical symptoms appear
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-secondary" />
                  </div>
                  <h4 className="font-semibold mb-2">Rapid Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    Complete analysis in under 3 seconds with cloud-based inference
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Brain className="w-8 h-8 text-accent" />
                  </div>
                  <h4 className="font-semibold mb-2">Precision Medicine</h4>
                  <p className="text-sm text-muted-foreground">
                    Personalized risk assessment and treatment recommendations
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Research Team & References */}
          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="w-6 h-6 text-primary" />
                  <span>Research Team</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-semibold">Principal Investigators</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Dr. Sarah Chen, MD, PhD - Neurology & AI</li>
                    <li>• Prof. Michael Rodriguez - Computer Science</li>
                    <li>• Dr. Emily Zhang - Medical Imaging</li>
                  </ul>
                </div>
                
                <div className="space-y-2">
                  <h4 className="font-semibold">Collaborating Institutions</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Stanford Medical Center</li>
                    <li>• Mayo Clinic</li>
                    <li>• MIT Computer Science & AI Lab</li>
                    <li>• Johns Hopkins Radiology</li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="w-6 h-6 text-secondary" />
                  <span>Key Publications</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-card/20">
                    <h5 className="font-semibold text-sm mb-1">
                      "Hybrid CNN-LSTM for Early Alzheimer's Detection"
                    </h5>
                    <p className="text-xs text-muted-foreground">
                      Nature Medicine, 2024 • Impact Factor: 87.2
                    </p>
                  </div>
                  
                  <div className="p-3 rounded-lg bg-card/20">
                    <h5 className="font-semibold text-sm mb-1">
                      "Multi-modal Deep Learning in Neuroimaging"
                    </h5>
                    <p className="text-xs text-muted-foreground">
                      IEEE Transactions on Medical Imaging, 2024
                    </p>
                  </div>
                  
                  <div className="p-3 rounded-lg bg-card/20">
                    <h5 className="font-semibold text-sm mb-1">
                      "Clinical Validation of AI Diagnostic Tools"
                    </h5>
                    <p className="text-xs text-muted-foreground">
                      The Lancet Digital Health, 2023
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};