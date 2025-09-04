import React, { useEffect, useState } from 'react';
import { Brain, AlertTriangle, CheckCircle, TrendingUp, ArrowLeft, Zap, Target, Layers, Activity } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { NeuralBackground } from '@/components/neural-background';
import { AdvancedMRIViewer } from '@/components/advanced-mri-viewer';
import { ValidationReport } from '@/components/validation-report';
import { useSearchParams, useNavigate } from 'react-router-dom';

const Results: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [results, setResults] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:5000' 
    : `${window.location.protocol}//${window.location.hostname}:5000`;
    
  const toAbsolute = (path?: string) => {
    if (!path) return '';
    return path.startsWith('http') ? path : `${API_BASE}${path}`;
  };

  useEffect(() => {
    const id = searchParams.get('id');
    if (!id) {
      setError('No result ID provided');
      return;
    }
    
    setLoading(true);
    setError(null);
    
    fetch(`${API_BASE}/api/results/${id}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        const data = await response.json();
        setResults(data);
      })
      .catch((err) => {
        console.error('Failed to load results:', err);
        setError(`Failed to load results: ${err.message}. Please ensure the backend server is running.`);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [searchParams, API_BASE]);

  const getRiskColor = (risk: string) => {
    const riskLower = risk.toLowerCase();
    if (riskLower.includes('normal')) return 'secondary';
    if (riskLower.includes('mci')) return 'destructive';
    if (riskLower.includes('moderate')) return 'destructive';
    if (riskLower.includes('severe')) return 'destructive';
    return 'outline';
  };

  const getRiskDescription = (prediction: string) => {
    switch (prediction) {
      case 'Normal': return 'No signs of cognitive impairment detected';
      case 'MCI': return 'Early signs of cognitive decline may be present';
      case 'Moderate Dementia': return 'Moderate cognitive impairment detected';
      case 'Severe Dementia': return 'Severe cognitive impairment detected';
      default: return 'Analysis complete';
    }
  };

  return (
    <div className="relative min-h-screen pt-24">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Loading State */}
          {loading && (
            <div className="text-center py-32">
              <div className="relative mb-8">
                <Brain className="w-20 h-20 mx-auto text-primary animate-neural-pulse" />
                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
              </div>
              <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Loading Analysis Results...
              </h2>
              <p className="text-xl text-muted-foreground">
                Processing your brain scan data
              </p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="text-center py-32">
              <div className="relative mb-8">
                <AlertTriangle className="w-20 h-20 mx-auto text-destructive animate-float" />
                <div className="absolute inset-0 bg-destructive/20 blur-2xl rounded-full animate-pulse" />
              </div>
              <h2 className="text-3xl font-bold mb-6 text-destructive">
                Error Loading Results
              </h2>
              <div className="max-w-2xl mx-auto p-6 bg-destructive/10 rounded-2xl border border-destructive/20">
                <p className="text-lg text-muted-foreground mb-6">{error}</p>
                <Button onClick={() => navigate('/upload')} variant="outline">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Try Another Scan
                </Button>
              </div>
            </div>
          )}

          {/* Results Content */}
          {!loading && !error && results && (
            <>
              <div className="text-center mb-12">
                <div className="relative inline-block mb-6">
                  <Brain className="w-20 h-20 mx-auto text-primary animate-float" />
                  <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-full animate-pulse" />
                </div>
                <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Analysis Complete
                </h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  AI-powered brain MRI analysis results
                </p>
              </div>

              {/* Check for invalid MRI */}
              {results.is_valid_mri === false && (
                <Card className="glass-card mb-8 border-destructive/50">
                  <CardContent className="p-8 text-center">
                    <AlertTriangle className="w-16 h-16 mx-auto text-destructive mb-4" />
                    <h3 className="text-2xl font-bold text-destructive mb-4">
                      Invalid MRI Image
                    </h3>
                    <p className="text-lg text-muted-foreground mb-6">
                      {results.error}
                    </p>
                    <Button onClick={() => navigate('/upload')} variant="outline">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Upload Valid MRI Scan
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Valid MRI Results */}
              {results.is_valid_mri !== false && (
                <>
                  {/* MRI Images */}
                  {results.original_image && results.highlighted_image && (
                    <Card className="glass-card mb-8">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-3">
                          <Brain className="w-8 h-8 text-primary" />
                          <span>Brain MRI Analysis</span>
                        </CardTitle>
                        <CardDescription>
                          Original scan and AI-generated attention heatmap
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <h3 className="text-lg font-semibold">Original MRI</h3>
                            <div className="relative rounded-lg overflow-hidden border-2 border-border">
                              <img
                                src={toAbsolute(results.original_image)}
                                alt="Original MRI scan"
                                className="w-full h-auto"
                                onError={(e) => {
                                  e.currentTarget.src = '/placeholder.svg';
                                }}
                              />
                            </div>
                          </div>
                          <div className="space-y-4">
                            <h3 className="text-lg font-semibold">AI Analysis Heatmap</h3>
                            <div className="relative rounded-lg overflow-hidden border-2 border-border">
                              <img
                                src={toAbsolute(results.highlighted_image)}
                                alt="AI analysis heatmap"
                                className="w-full h-auto"
                                onError={(e) => {
                                  e.currentTarget.src = '/placeholder.svg';
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Main Result */}
                  <Card className="glass-card mb-8">
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-3">
                        <CheckCircle className="w-8 h-8 text-primary" />
                        <span>Diagnosis Results</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center p-8">
                        <div className="mb-6">
                          <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            {results.prediction}
                          </h2>
                          <p className="text-lg text-muted-foreground">
                            {getRiskDescription(results.prediction)}
                          </p>
                        </div>
                        
                        <div className="mb-6">
                          <Badge variant={getRiskColor(results.prediction)} className="px-6 py-2 text-lg">
                            {results.confidence?.toFixed(1) || '0'}% Confidence
                          </Badge>
                        </div>
                        
                        <Progress 
                          value={results.confidence || 0} 
                          className="mb-4 h-3" 
                        />
                        <div className="flex justify-between text-sm text-muted-foreground">
                          <span>0%</span>
                          <span>Model Confidence</span>
                          <span>100%</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Detailed Scores */}
                  {results.confidence_scores && (
                    <Card className="glass-card mb-8">
                      <CardHeader>
                        <CardTitle className="flex items-center space-x-3">
                          <TrendingUp className="w-8 h-8 text-primary" />
                          <span>Detailed Analysis</span>
                        </CardTitle>
                        <CardDescription>
                          Probability scores for each condition
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          {Object.entries(results.confidence_scores).map(([condition, score]) => (
                            <div key={condition} className="space-y-2">
                              <div className="flex justify-between items-center">
                                <span className="font-medium">{condition}</span>
                                <span className="text-sm text-muted-foreground">
                                  {(score as number).toFixed(1)}%
                                </span>
                              </div>
                              <Progress value={score as number} className="h-2" />
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Navigation */}
                  <div className="text-center">
                    <Button onClick={() => navigate('/upload')} size="lg">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Analyze Another Scan
                    </Button>
                  </div>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;
export { Results as ResultsPage };