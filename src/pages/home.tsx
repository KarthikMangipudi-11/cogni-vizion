import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Upload, Zap, Shield, BarChart3, ArrowRight, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { NeuralBackground } from '@/components/neural-background';

export const HomePage: React.FC = () => {
  return (
    <div className="relative min-h-screen">
      <NeuralBackground />
      
      {/* Hero Section */}
      <section className="relative z-20 pt-32 pb-20 px-6">
        <div className="container mx-auto text-center">
          <div className="max-w-4xl mx-auto">
            <div className="relative inline-block mb-6">
              <Brain className="w-20 h-20 mx-auto text-primary animate-float" />
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
              <div className="morphing-bg absolute inset-0 w-32 h-32 -translate-x-6 -translate-y-6" />
            </div>
            
            <h1 className="text-6xl md:text-8xl font-extrabold mb-8 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
              NeuroScan AI
            </h1>
            
            <h2 className="text-2xl md:text-4xl text-foreground mb-6 font-bold">
              A Novel Hybrid Deep Learning Approach for
            </h2>
            <h3 className="text-3xl md:text-5xl font-bold text-primary mb-12">
              Early Alzheimer's Disease Diagnosis
            </h3>
            
            <p className="text-xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed font-medium">
              Leveraging advanced CNN-LSTM hybrid neural networks to analyze MRI scans 
              with unprecedented accuracy, enabling early detection and intervention for better patient outcomes.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="energy" size="lg" asChild className="hover:glow-primary">
                <Link to="/upload" className="flex items-center space-x-2">
                  <Upload className="w-5 h-5 animate-neural-pulse" />
                  <span>Upload MRI Scan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              
              <Button variant="quantum" size="lg" asChild className="hover:glow-secondary">
                <Link to="/about" className="flex items-center space-x-2">
                  <Info className="w-5 h-5" />
                  <span>Learn More</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-20 py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Advanced AI Technology
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium">
              Combining cutting-edge machine learning with medical expertise for accurate diagnosis
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <Card className="glass-card hover:border-primary/30 transition-all duration-500 group neural-bg relative overflow-hidden">
              <div className="morphing-bg absolute inset-0" />
              <CardHeader className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:animate-neural-pulse group-hover:glow-primary">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-primary group-hover:animate-hologram-flicker">Hybrid CNN-LSTM</CardTitle>
                <CardDescription>
                  Advanced neural network architecture combining spatial and temporal analysis
                </CardDescription>
              </CardHeader>
              <CardContent className="relative z-10">
                <p className="text-sm text-muted-foreground">
                  Our hybrid model processes MRI data through convolutional layers for spatial features 
                  and LSTM networks for sequential pattern recognition.
                </p>
              </CardContent>
              {Array.from({ length: 2 }).map((_, i) => (
                <div
                  key={i}
                  className="neural-line absolute w-full"
                  style={{
                    top: `${30 + i * 40}%`,
                    animationDelay: `${i * 0.8}s`
                  }}
                />
              ))}
            </Card>

            <Card className="glass-card hover:border-secondary/30 transition-all duration-500 group transform-3d hover:rotate-y-12">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4 group-hover:animate-neural-pulse group-hover:glow-secondary">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
                <CardTitle className="text-secondary">High Accuracy</CardTitle>
                <CardDescription>
                  96.7% accuracy in detecting mild cognitive impairment and early-stage Alzheimer's
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Validated on extensive datasets with clinical correlation, 
                  outperforming traditional diagnostic methods.
                </p>
              </CardContent>
              <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="particle animate-particle-flow"
                    style={{
                      left: `${i * 30}%`,
                      animationDelay: `${i * 2}s`,
                      animationDuration: '8s'
                    }}
                  />
                ))}
              </div>
            </Card>

            <Card className="glass-card hover:border-accent/30 transition-all duration-500 group hologram">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:animate-neural-pulse group-hover:glow-accent">
                  <BarChart3 className="w-6 h-6 text-accent" />
                </div>
                <CardTitle className="text-accent">Detailed Analysis</CardTitle>
                <CardDescription>
                  Comprehensive reports with confidence scores and progression indicators
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Get detailed insights into brain regions, atrophy patterns, 
                  and progression risk factors.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative z-20 py-20 px-6">
        <div className="container mx-auto text-center">
          <div className="glass-card max-w-4xl mx-auto p-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto font-medium">
              Upload your MRI scan now and receive a comprehensive AI-powered analysis 
              within minutes.
            </p>
            <Button variant="energy" size="lg" asChild className="hover:glow-primary">
              <Link to="/upload" className="flex items-center space-x-2">
                <Upload className="w-5 h-5 animate-neural-pulse" />
                <span>Begin Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};