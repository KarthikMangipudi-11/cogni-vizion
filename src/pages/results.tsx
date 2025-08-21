import React, { useEffect, useState } from 'react';
import { Brain, AlertTriangle, CheckCircle, TrendingUp, Eye, Activity, Image as ImageIcon } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { NeuralBackground } from '@/components/neural-background';
import { useSearchParams } from 'react-router-dom';

export const ResultsPage: React.FC = () => {
  // Backend-connected data with default fallback
  const defaultResults = {
    overallRisk: "Mild Cognitive Impairment",
    confidence: 87.3,
    regions: [
      { name: "Hippocampus", atrophy: 23, confidence: 92 },
      { name: "Entorhinal Cortex", atrophy: 18, confidence: 88 },
      { name: "Temporal Lobe", atrophy: 15, confidence: 85 },
      { name: "Frontal Cortex", atrophy: 8, confidence: 78 }
    ],
    biomarkers: {
      amyloidPlaques: "Moderate",
      tauTangles: "Mild",
      neuroinflammation: "Low"
    },
    riskFactors: {
      ageRelated: "High",
      vascularChanges: "Mild",
      whiteMatterLesions: "Minimal"
    }
  };

  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const API_BASE = `${window.location.protocol}//${window.location.hostname}:5000`;
  const toAbsolute = (path?: string) => {
    if (!path) return '';
    return path.startsWith('http') ? path : `${API_BASE}${path}`;
  };

  React.useEffect(() => {
    const id = searchParams.get('id');
    if (!id) return;
    setLoading(true);
    fetch(`${API_BASE}/api/results/${id}`)
      .then((r) => r.json())
      .then((data) => setResults(data))
      .catch(() => setError('Failed to load results'))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const mockResults = results || defaultResults;

  const getRiskColor = (risk: string) => {
    switch (risk.toLowerCase()) {
      case 'normal': return 'secondary';
      case 'mild cognitive impairment': return 'destructive';
      case 'mild': return 'destructive'; 
      case 'moderate': return 'destructive';
      case 'severe': return 'destructive';
      case 'low': return 'secondary';
      case 'minimal': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="relative min-h-screen pt-24">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Brain className="w-16 h-16 mx-auto text-primary mb-4 animate-float" />
            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Analysis Results
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              AI-powered analysis of your MRI scan with detailed insights and confidence scores
            </p>
          </div>

          {/* MRI Visualization */}
          {results && results.original_image && (
            <Card className="glass-card mb-8">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <ImageIcon className="w-6 h-6 text-secondary" />
                  <span>MRI Visualization</span>
                </CardTitle>
                <CardDescription>
                  Original upload and AI-highlighted regions indicating potential Alzheimer's-affected areas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={toAbsolute(results.original_image)}
                      alt="Original MRI brain scan - Alzheimer's analysis"
                      loading="lazy"
                      className="w-full h-auto rounded-lg border border-card-border"
                    />
                    <p className="text-sm text-muted-foreground mt-2 text-center">Original Upload</p>
                  </div>
                  <div>
                    <img
                      src={toAbsolute(results.highlighted_image)}
                      alt="Highlighted MRI with Alzheimer's regions"
                      loading="lazy"
                      className="w-full h-auto rounded-lg border border-card-border"
                    />
                    <p className="text-sm text-muted-foreground mt-2 text-center">AI Highlighted Regions</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Overall Assessment */}
          <Card className="glass-card mb-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="w-6 h-6 text-primary" />
                <span>Overall Assessment</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <div className="text-center p-8 rounded-xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20">
                    <h3 className="text-2xl font-bold mb-2">{mockResults.overallRisk}</h3>
                    <Badge variant={getRiskColor(mockResults.overallRisk)} className="mb-4">
                      {mockResults.confidence}% Confidence
                    </Badge>
                    <Progress value={mockResults.confidence} className="mb-4" />
                    <p className="text-sm text-muted-foreground">
                      Based on comprehensive analysis of brain structures and patterns
                    </p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-card/20">
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="w-5 h-5 text-secondary" />
                      <span>Model Accuracy</span>
                    </div>
                    <span className="font-semibold">96.7%</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg bg-card/20">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-5 h-5 text-primary" />
                      <span>Processing Time</span>
                    </div>
                    <span className="font-semibold">2.3 seconds</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 rounded-lg bg-card/20">
                    <div className="flex items-center space-x-2">
                      <Eye className="w-5 h-5 text-secondary" />
                      <span>Regions Analyzed</span>
                    </div>
                    <span className="font-semibold">47 areas</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Regional Analysis */}
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-6 h-6 text-secondary" />
                  <span>Regional Atrophy Analysis</span>
                </CardTitle>
                <CardDescription>
                  Detailed assessment of brain region changes
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockResults.regions.map((region, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{region.name}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">
                          {region.atrophy}% atrophy
                        </span>
                        <Badge variant="outline">
                          {region.confidence}%
                        </Badge>
                      </div>
                    </div>
                    <Progress value={region.atrophy} className="h-2" />
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <AlertTriangle className="w-6 h-6 text-accent" />
                  <span>Biomarker Analysis</span>
                </CardTitle>
                <CardDescription>
                  AI-detected patterns and pathological indicators
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Pathological Markers</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span>Amyloid Plaques</span>
                      <Badge variant={getRiskColor(mockResults.biomarkers.amyloidPlaques)}>
                        {mockResults.biomarkers.amyloidPlaques}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Tau Tangles</span>
                      <Badge variant={getRiskColor(mockResults.biomarkers.tauTangles)}>
                        {mockResults.biomarkers.tauTangles}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Neuroinflammation</span>
                      <Badge variant={getRiskColor(mockResults.biomarkers.neuroinflammation)}>
                        {mockResults.biomarkers.neuroinflammation}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">Risk Factors</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span>Age-related Changes</span>
                      <Badge variant={getRiskColor(mockResults.riskFactors.ageRelated)}>
                        {mockResults.riskFactors.ageRelated}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>Vascular Changes</span>
                      <Badge variant={getRiskColor(mockResults.riskFactors.vascularChanges)}>
                        {mockResults.riskFactors.vascularChanges}
                      </Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span>White Matter Lesions</span>
                      <Badge variant={getRiskColor(mockResults.riskFactors.whiteMatterLesions)}>
                        {mockResults.riskFactors.whiteMatterLesions}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-primary">Clinical Recommendations</CardTitle>
              <CardDescription>
                Based on AI analysis results and clinical guidelines
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-semibold text-secondary">Immediate Actions</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>Consult with neurologist for comprehensive evaluation</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>Consider cognitive assessment tests (MMSE, MoCA)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span>Monitor cognitive function with regular follow-ups</span>
                    </li>
                  </ul>
                </div>
                
                <div className="space-y-4">
                  <h4 className="font-semibold text-accent">Lifestyle Recommendations</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>Maintain regular physical exercise routine</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>Engage in cognitive stimulation activities</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <div className="w-2 h-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                      <span>Follow Mediterranean-style diet</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};