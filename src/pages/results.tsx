import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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

    // Alzheimer's detection results
    const mockResults = {
      file_id: resultId,
      predicted_class: "Early Stage Detection",
      confidence: 92.4,
      original_image: "/placeholder-mri.jpg",
      gradcam_image: "/placeholder-gradcam.jpg",
      analysis_time: "1.8 seconds",
      model_version: "v3.2",
      
      // Affected areas for visualization (coordinates only)
      affected_areas: [
        { x: 180, y: 120, score: 0.97 },
        { x: 280, y: 180, score: 0.89 },
        { x: 220, y: 80, score: 0.76 },
        { x: 260, y: 140, score: 0.68 }
      ]
    };

    setResults(mockResults);
  }, [searchParams]);


  return (
    <div className="relative min-h-screen pt-24">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="relative inline-block mb-6">
              <Brain className="w-16 h-16 mx-auto text-primary animate-float glow-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              Alzheimer's Disease Analysis
            </h1>
          </div>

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
                    <div className="flex items-center justify-center space-x-3">
                      <span className="text-lg text-muted-foreground">Confidence:</span>
                      <span className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                        {results.confidence}%
                      </span>
                    </div>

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
                detectedRegions={results.affected_areas.map((area: any) => ({
                  x: area.x,
                  y: area.y,
                  width: 50,
                  height: 50,
                  confidence: area.score,
                  region: ""
                }))}
                className="animate-fade-in"
              />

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
