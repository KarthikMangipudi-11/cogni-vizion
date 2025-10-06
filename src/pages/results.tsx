import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, Brain, Activity, Dumbbell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NeuralBackground } from '@/components/neural-background';
import { Brain3DViewer } from '@/components/brain-3d-viewer';

const Results = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:5000' 
    : `${window.location.protocol}//${window.location.hostname}:5000`;

  useEffect(() => {
    const resultId = searchParams.get('id');
    if (!resultId) {
      setError('No result ID provided');
      return;
    }

    // Clear previous results first
    setResults(null);

    // Get real analysis results from sessionStorage
    const storedResults = sessionStorage.getItem('analysisResults');
    if (storedResults) {
      try {
        const parsedResults = JSON.parse(storedResults);
        setResults(parsedResults);
      } catch (err) {
        console.error('Error parsing stored results:', err);
        setError('Error loading analysis results');
      }
    } else {
      setError('No analysis data found');
    }
  }, [searchParams]);


  return (
    <div className="relative min-h-screen pt-24">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="relative inline-block mb-6">
              <Brain className="w-16 h-16 mx-auto text-primary animate-float glow-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Alzheimer's Disease Analysis
            </h1>
          </div>

          {error && (
            <Card className="glass-card border-destructive/30 mb-8">
              <CardContent className="pt-8">
                <div className="text-center space-y-4">
                  <p className="text-destructive font-medium">{error}</p>
                  <Button asChild variant="outline">
                    <Link to="/upload">
                      <ArrowLeft className="w-5 h-5 mr-2" />
                      Back to Upload
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {results && (
            <div className="grid gap-8">
              {/* Analysis Result Card */}
              <Card className="glass-card border-primary/30">
                <CardContent className="pt-8">
                  <div className="text-center space-y-6">
                    {/* Detection Label */}
                    <div>
                      <Badge className="text-2xl px-8 py-4 bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-primary/40">
                        {results.predicted_class}
                      </Badge>
                    </div>
                    
                    {/* Confidence Score */}
                    <div className="text-center">
                      <div className="text-6xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        {results.confidence?.toFixed(1)}%
                      </div>
                      <div className="text-sm text-muted-foreground mt-2">Confidence Score</div>
                    </div>

                    {/* Model Performance Metrics */}
                    {(results.precision || results.recall || results.f1_score) && (
                      <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-4">
                        {results.precision && (
                          <div className="text-center p-4 rounded-xl bg-gradient-to-br from-card/40 to-primary/5 border border-card-border">
                            <div className="text-3xl font-bold text-primary">{(results.precision * 100).toFixed(1)}%</div>
                            <div className="text-sm text-muted-foreground mt-1">Precision</div>
                          </div>
                        )}
                        {results.recall && (
                          <div className="text-center p-4 rounded-xl bg-gradient-to-br from-card/40 to-secondary/5 border border-card-border">
                            <div className="text-3xl font-bold text-secondary">{(results.recall * 100).toFixed(1)}%</div>
                            <div className="text-sm text-muted-foreground mt-1">Recall</div>
                          </div>
                        )}
                        {results.f1_score && (
                          <div className="text-center p-4 rounded-xl bg-gradient-to-br from-card/40 to-accent/5 border border-card-border">
                            <div className="text-3xl font-bold text-accent">{(results.f1_score * 100).toFixed(1)}%</div>
                            <div className="text-sm text-muted-foreground mt-1">F1 Score</div>
                          </div>
                        )}
                      </div>
                    )}
                    
                    {/* Analysis Details */}
                    <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-4">
                      <div className="text-center p-4 rounded-xl bg-gradient-to-br from-card/40 to-primary/5 border border-card-border">
                        <div className="text-sm text-muted-foreground mb-1">Analysis Time</div>
                        <div className="text-lg font-semibold text-primary">{results.analysis_time}</div>
                      </div>
                      <div className="text-center p-4 rounded-xl bg-gradient-to-br from-card/40 to-primary/5 border border-card-border">
                        <div className="text-sm text-muted-foreground mb-1">Model</div>
                        <div className="text-lg font-semibold text-primary">{results.model_version}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Brain MRI Visualization */}
              <Brain3DViewer
                originalImage={results.original_image}
                heatmapImage={results.gradcam_image}
                detectedRegions={results.affected_areas?.map((area: any) => ({
                  x: area.x,
                  y: area.y,
                  width: 50,
                  height: 50,
                  confidence: area.score,
                  region: ""
                })) || []}
                className="animate-fade-in"
              />

              {/* Clinical Treatments Section */}
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                <Card className="glass-card border-primary/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-primary">
                      <Dumbbell className="w-6 h-6" />
                      Physical Activities
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
                        <h4 className="font-semibold text-primary mb-2">Aerobic Exercise</h4>
                        <p className="text-sm text-muted-foreground">
                          30 minutes of walking, swimming, or cycling daily to improve blood flow to the brain
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
                        <h4 className="font-semibold text-primary mb-2">Strength Training</h4>
                        <p className="text-sm text-muted-foreground">
                          Light resistance exercises 2-3 times per week to maintain muscle mass and cognitive function
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
                        <h4 className="font-semibold text-primary mb-2">Balance & Coordination</h4>
                        <p className="text-sm text-muted-foreground">
                          Yoga, Tai Chi, or simple balance exercises to prevent falls and improve stability
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="glass-card border-secondary/30">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-secondary">
                      <Activity className="w-6 h-6" />
                      Mental Activities
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-3">
                      <div className="p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
                        <h4 className="font-semibold text-secondary mb-2">Cognitive Training</h4>
                        <p className="text-sm text-muted-foreground">
                          Puzzles, memory games, and brain training apps to stimulate neural pathways
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
                        <h4 className="font-semibold text-secondary mb-2">Social Engagement</h4>
                        <p className="text-sm text-muted-foreground">
                          Regular social interactions, group activities, and community involvement
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
                        <h4 className="font-semibold text-secondary mb-2">Learning & Creativity</h4>
                        <p className="text-sm text-muted-foreground">
                          Learning new skills, reading, music, art, or language studies to keep the mind active
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Action Buttons */}
              <div className="flex justify-center space-x-6 pt-8">
                <Button 
                  variant="outline" 
                  size="lg" 
                  asChild
                  className="hover:scale-105 transition-transform duration-300"
                >
                  <Link to="/upload">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Analyze Another Scan
                  </Link>
                </Button>
                <Button 
                  variant="default" 
                  size="lg"
                  className="hover:scale-105 transition-transform duration-300"
                  onClick={() => window.print()}
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Report
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;
export { Results as ResultsPage };
