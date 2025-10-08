import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Activity, Dumbbell, Heart, Brain as BrainIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NeuralBackground } from '@/components/neural-background';

const Results = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<any | null>(null);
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

    setResults(null);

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
    <div className="relative min-h-screen pt-20">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-12">
        <div className="max-w-7xl mx-auto space-y-12">
          
          {error && (
            <Card className="glass-card border-destructive/30">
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
            <>
              {/* Header with Diagnosis */}
              <div className="text-center space-y-4">
                <Badge className="text-xl px-6 py-3 bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-primary/40">
                  {results.prediction || results.predicted_class}
                </Badge>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Analysis Results
                </h1>
              </div>

              {/* Side-by-Side MRI Images */}
              <Card className="glass-card p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Original MRI */}
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-center">Original MRI</h2>
                    <div className="relative rounded-xl overflow-hidden border-2 border-card-border shadow-2xl bg-black/20">
                      {results.original_image ? (
                        <img 
                          src={results.original_image?.startsWith('http') ? results.original_image : `${API_BASE}${results.original_image}` } 
                          alt="Original MRI" 
                          className="w-full h-auto object-contain"
                          style={{ minHeight: '400px' }}
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                            const fallback = document.createElement('div');
                            fallback.className = 'flex items-center justify-center h-[400px] text-muted-foreground';
                            fallback.textContent = 'Image not available';
                            e.currentTarget.parentElement?.appendChild(fallback);
                          }}
                        />
                      ) : (
                        <div className="flex items-center justify-center h-[400px] text-muted-foreground">
                          Original image not available
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Analyzed MRI with Red Highlights */}
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-center">Analyzed MRI</h2>
                    <div className="relative rounded-xl overflow-hidden border-2 border-destructive/50 shadow-2xl bg-black/20">
                      {results.gradcam_image ? (
                        <>
                          <img 
                            src={(results.highlighted_image || results.gradcam_image)?.startsWith('http') ? (results.highlighted_image || results.gradcam_image) : `${API_BASE}${results.highlighted_image || results.gradcam_image}` } 
                            alt="Analyzed MRI with Heatmap" 
                            className="w-full h-auto object-contain"
                            style={{ minHeight: '400px' }}
                            onError={(e) => {
                              e.currentTarget.style.display = 'none';
                              const fallback = document.createElement('div');
                              fallback.className = 'flex items-center justify-center h-[400px] text-muted-foreground';
                              fallback.textContent = 'Analyzed image not available';
                              e.currentTarget.parentElement?.appendChild(fallback);
                            }}
                          />
                          <div className="absolute top-4 right-4 bg-destructive/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-semibold text-white">
                            Affected Areas
                          </div>
                        </>
                      ) : (
                        <div className="flex items-center justify-center h-[400px] text-muted-foreground">
                          Analyzed image not available
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Metrics Below Images */}
                <div className="mt-8 flex flex-wrap justify-center gap-6">
                  {/* Accuracy */}
                  <div className="text-center px-6 py-3 rounded-lg bg-gradient-to-br from-primary/10 to-primary/20 border border-primary/30">
                    <div className="text-2xl font-bold text-primary">
                      {(() => {
                        const val = results?.accuracy ?? results?.metrics?.accuracy ?? results?.performance?.accuracy;
                        if (typeof val === 'number') {
                          const pct = val > 1 ? val : val * 100;
                          return `${pct.toFixed(1)}%`;
                        }
                        return 'N/A';
                      })()}
                    </div>
                    <div className="text-xs text-muted-foreground font-semibold">Accuracy</div>
                  </div>

                  {/* Precision */}
                  <div className="text-center px-6 py-3 rounded-lg bg-gradient-to-br from-secondary/10 to-secondary/20 border border-secondary/30">
                    <div className="text-2xl font-bold text-secondary">
                      {(() => {
                        const val = results?.precision ?? results?.metrics?.precision ?? results?.performance?.precision;
                        if (typeof val === 'number') {
                          const pct = val > 1 ? val : val * 100;
                          return `${pct.toFixed(1)}%`;
                        }
                        return 'N/A';
                      })()}
                    </div>
                    <div className="text-xs text-muted-foreground font-semibold">Precision</div>
                  </div>

                  {/* Recall */}
                  <div className="text-center px-6 py-3 rounded-lg bg-gradient-to-br from-accent/10 to-accent/20 border border-accent/30">
                    <div className="text-2xl font-bold text-accent">
                      {(() => {
                        const val = results?.recall ?? results?.metrics?.recall ?? results?.performance?.recall ?? results?.sensitivity ?? results?.tpr;
                        if (typeof val === 'number') {
                          const pct = val > 1 ? val : val * 100;
                          return `${pct.toFixed(1)}%`;
                        }
                        return 'N/A';
                      })()}
                    </div>
                    <div className="text-xs text-muted-foreground font-semibold">Recall</div>
                  </div>

                  {/* F1-Score */}
                  <div className="text-center px-6 py-3 rounded-lg bg-gradient-to-br from-primary/10 to-primary/20 border border-primary/30">
                    <div className="text-2xl font-bold text-primary">
                      {(() => {
                        const val = results?.f1_score ?? results?.f1 ?? results?.metrics?.f1 ?? results?.metrics?.f1_score ?? results?.performance?.f1 ?? results?.performance?.f1_score;
                        if (typeof val === 'number') {
                          const pct = val > 1 ? val : val * 100;
                          return `${pct.toFixed(1)}%`;
                        }
                        return 'N/A';
                      })()}
                    </div>
                    <div className="text-xs text-muted-foreground font-semibold">F1-Score</div>
                  </div>
                </div>
              </Card>

              {/* Clinical Insights Section */}
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    Clinical Recommendations
                  </h2>
                  <p className="text-muted-foreground">
                    Lifestyle activities to support cognitive health
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Treatment Suggestions */}
                  <Card className="glass-card border-primary/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-primary">
                        <Heart className="w-6 h-6" />
                        Treatment Suggestions
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
                        <h4 className="font-semibold text-primary mb-2">Medical Consultation</h4>
                        <p className="text-sm text-muted-foreground">
                          Regular check-ups with a neurologist to monitor cognitive function and adjust treatment plans
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
                        <h4 className="font-semibold text-primary mb-2">Medication Management</h4>
                        <p className="text-sm text-muted-foreground">
                          Discuss FDA-approved medications with your doctor to help manage symptoms
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
                        <h4 className="font-semibold text-primary mb-2">Dietary Support</h4>
                        <p className="text-sm text-muted-foreground">
                          Mediterranean diet rich in omega-3 fatty acids, antioxidants, and whole grains
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Physical & Mental Activities */}
                  <Card className="glass-card border-secondary/30">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-3 text-secondary">
                        <BrainIcon className="w-6 h-6" />
                        Physical & Mental Activities
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
                        <h4 className="font-semibold text-secondary mb-2">
                          <Dumbbell className="w-4 h-4 inline mr-2" />
                          Aerobic Exercise
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          30 minutes daily of walking, swimming, or dancing to boost blood flow
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
                        <h4 className="font-semibold text-secondary mb-2">
                          <Activity className="w-4 h-4 inline mr-2" />
                          Cognitive Training
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Puzzles, memory games, reading, and learning new skills to stimulate brain activity
                        </p>
                      </div>
                      <div className="p-4 rounded-lg bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
                        <h4 className="font-semibold text-secondary mb-2">Social Engagement</h4>
                        <p className="text-sm text-muted-foreground">
                          Regular social interactions and group activities to maintain mental well-being
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Re-upload Button */}
              <div className="flex justify-center pt-8">
                <Button 
                  variant="neural"
                  size="lg" 
                  asChild
                  className="hover:scale-105 transition-transform duration-300"
                >
                  <Link to="/upload">
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Re-upload Another MRI
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;
export { Results as ResultsPage };
