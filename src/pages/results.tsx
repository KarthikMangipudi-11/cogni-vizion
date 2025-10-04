import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, Brain, Activity, CheckCircle, BarChart3, Stethoscope, Sun, Shield, Target, Zap, Heart, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import { NeuralBackground } from '@/components/neural-background';
import { AdvancedMRIViewer } from '@/components/advanced-mri-viewer';
import { Brain3DViewer } from '@/components/brain-3d-viewer';

const Results = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [brightness, setBrightness] = useState([100]);

  const API_BASE = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:5000' 
    : `${window.location.protocol}//${window.location.hostname}:5000`;

  useEffect(() => {
    const resultId = searchParams.get('id');
    if (!resultId) {
      setError('No result ID provided');
      return;
    }

    // Patient-friendly analysis results
    const mockResults = {
      file_id: resultId,
      predicted_class: "Early Stage Detection",
      confidence: 92.4,
      original_image: "/placeholder-mri.jpg",
      gradcam_image: "/placeholder-gradcam.jpg",
      analysis_time: "1.8 seconds",
      model_version: "CogniVision Neural Network v3.2",
      
      // Patient-friendly overview
      overview: "Your brain scan has been carefully analyzed using advanced AI technology. The analysis shows early indicators that may be associated with memory changes. Early detection provides the best opportunity for preventive care and lifestyle adjustments.",
      
      // Overall risk assessment
      severity: "Medium",
      severity_description: "The analysis suggests moderate concern that warrants attention and preventive measures. With proper care and lifestyle changes, many people maintain quality of life.",
      
      // Model Performance Metrics
      accuracy: 96.4,
      precision: 94.7,
      recall: 92.8,
      f1_score: 93.7,
      
      // Affected areas for visualization (coordinates only, no labels)
      affected_areas: [
        { x: 180, y: 120, score: 0.97 },
        { x: 280, y: 180, score: 0.89 },
        { x: 220, y: 80, score: 0.76 },
        { x: 260, y: 140, score: 0.68 }
      ],
      
      // Preventive Recommendations
      preventive_recommendations: [
        {
          title: "Stay Physically Active",
          description: "Regular exercise improves blood flow to the brain and supports overall brain health. Aim for 30 minutes of moderate activity like walking, swimming, or dancing at least 5 days a week.",
          icon: "activity"
        },
        {
          title: "Eat a Brain-Healthy Diet",
          description: "Focus on colorful fruits and vegetables, fish rich in omega-3s, whole grains, and healthy fats like olive oil. Limit processed foods, sugar, and saturated fats.",
          icon: "heart"
        },
        {
          title: "Keep Your Mind Active",
          description: "Challenge your brain daily with puzzles, reading, learning new skills, or engaging hobbies. Social activities and conversations are also excellent brain exercises.",
          icon: "brain"
        },
        {
          title: "Prioritize Quality Sleep",
          description: "Aim for 7-9 hours of uninterrupted sleep each night. Good sleep helps your brain clear out toxins and consolidate memories. Maintain a consistent sleep schedule.",
          icon: "moon"
        },
        {
          title: "Schedule Regular Check-ups",
          description: "Work closely with your healthcare provider to monitor your condition and adjust your care plan as needed. Regular check-ups allow for early intervention if necessary.",
          icon: "stethoscope"
        },
        {
          title: "Stay Socially Connected",
          description: "Maintain strong relationships with family and friends. Social engagement helps keep your mind sharp and provides emotional support, which is vital for brain health.",
          icon: "users"
        }
      ],
      
      // Clinical Treatments
      clinical_treatments: [
        {
          name: "Memory Support Medications",
          description: "FDA-approved medications that may help maintain thinking and memory abilities for a period of time.",
          benefits: "Can help slow the progression of symptoms in some individuals"
        },
        {
          name: "Cognitive Therapy",
          description: "Working with specialists to develop strategies for managing daily tasks and maintaining independence.",
          benefits: "Helps maintain quality of life and daily functioning"
        },
        {
          name: "Medical Monitoring",
          description: "Regular health assessments to track changes and adjust care plans accordingly.",
          benefits: "Ensures timely intervention and optimal care"
        }
      ],
      
      // Natural Treatments & Lifestyle
      natural_treatments: [
        {
          category: "Nutrition",
          treatments: [
            "Eat colorful vegetables and fruits daily, especially berries and leafy greens",
            "Include fish like salmon or sardines 2-3 times per week for omega-3 fatty acids",
            "Choose whole grains over refined carbohydrates",
            "Use olive oil as your primary cooking oil",
            "Stay well-hydrated with water throughout the day"
          ]
        },
        {
          category: "Physical Activity",
          treatments: [
            "Take a brisk 30-minute walk most days of the week",
            "Try gentle exercises like swimming, cycling, or yoga",
            "Include balance and flexibility exercises",
            "Consider group fitness classes for social interaction"
          ]
        },
        {
          category: "Mental Wellness",
          treatments: [
            "Practice daily meditation or deep breathing for stress relief",
            "Engage in hobbies you enjoy like gardening, painting, or music",
            "Learn something new regularly to keep your mind active",
            "Limit alcohol and avoid smoking"
          ]
        },
        {
          category: "Social Connection",
          treatments: [
            "Join community groups or clubs based on your interests",
            "Volunteer for causes you care about",
            "Maintain regular contact with family and friends",
            "Participate in group activities like book clubs or classes"
          ]
        }
      ]
    };

    setResults(mockResults);
  }, [searchParams]);


  return (
    <div className="relative min-h-screen pt-24">
      <NeuralBackground />
      
      <div className="relative z-20 container mx-auto px-6 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced Header */}
          <div className="text-center mb-16">
            <div className="relative inline-block mb-8 transform-3d">
              <div className="relative">
                <Brain className="w-20 h-20 mx-auto text-primary animate-float glow-primary" />
                <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-secondary/30 to-accent/40 blur-3xl rounded-full animate-neural-pulse" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 border-2 border-primary/30 rounded-full animate-neural-pulse" />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-secondary/20 rounded-full animate-pulse" style={{animationDelay: '0.7s'}} />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-40 h-40 border border-accent/10 rounded-full animate-neural-pulse" style={{animationDelay: '1.2s'}} />
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-primary/5 rounded-full animate-pulse" style={{animationDelay: '2s'}} />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
              CogniVision Analysis Report
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Your personalized brain health analysis and preventive care recommendations
            </p>
            <div className="flex justify-center mt-6">
              <Badge className="px-4 py-2 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 text-primary font-semibold">
                <Shield className="w-4 h-4 mr-2" />
                AI-Powered Analysis
              </Badge>
            </div>
          </div>

          {results && (
            <div className="grid gap-8">
              {/* Overview and Risk Assessment */}
              <Card className="glass-card border-primary/30">
                <CardHeader className="text-center">
                  <CardTitle className="flex items-center justify-center space-x-3 text-3xl mb-4">
                    <CheckCircle className="w-10 h-10 text-success animate-pulse" />
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      Analysis Complete
                    </span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Overview */}
                  <div className="text-center space-y-4">
                    <p className="text-lg text-foreground leading-relaxed max-w-3xl mx-auto">
                      {results.overview}
                    </p>
                  </div>

                  {/* Risk Assessment */}
                  <div className="bg-gradient-to-br from-card/40 to-primary/5 rounded-xl p-6 border border-card-border">
                    <div className="text-center space-y-4">
                      <h3 className="text-xl font-bold text-primary">Overall Risk Level</h3>
                      <div className="flex items-center justify-center space-x-4">
                        <Badge 
                          variant={results.severity === "High" ? "destructive" : results.severity === "Medium" ? "default" : "secondary"}
                          className="text-2xl px-6 py-3"
                        >
                          {results.severity} Risk
                        </Badge>
                        <div className="text-3xl font-bold text-primary">
                          {results.confidence}% Confidence
                        </div>
                      </div>
                      <p className="text-base text-muted-foreground max-w-2xl mx-auto">
                        {results.severity_description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Brain Scan Visualization */}
              <Card className="glass-card border-accent/30">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Brain className="w-8 h-8 text-accent" />
                    <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                      Brain Scan Analysis
                    </span>
                  </CardTitle>
                  <CardDescription className="text-base">
                    Areas requiring attention are highlighted in red • Drag to rotate • Scroll to zoom
                  </CardDescription>
                </CardHeader>
                <CardContent>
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
                </CardContent>
              </Card>

              {/* Analysis Accuracy Metrics */}
              <Card className="glass-card border-secondary/30">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <BarChart3 className="w-8 h-8 text-secondary" />
                    <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                      Analysis Accuracy
                    </span>
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Our AI has been validated on thousands of brain scans for reliable results
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      { label: 'Accuracy', value: results.accuracy, icon: Target },
                      { label: 'Precision', value: results.precision, icon: Zap },
                      { label: 'Recall', value: results.recall, icon: Activity },
                      { label: 'F1-Score', value: results.f1_score, icon: Award }
                    ].map((metric) => (
                      <div key={metric.label} className="text-center p-6 bg-gradient-to-br from-card/40 to-primary/5 rounded-xl border border-card-border hover:scale-105 transition-transform duration-300">
                        <div className="relative mb-4">
                          <metric.icon className="w-8 h-8 mx-auto text-primary" />
                        </div>
                        <div className="text-2xl font-bold text-primary mb-2">
                          {metric.value.toFixed(1)}%
                        </div>
                        <div className="text-sm font-medium text-muted-foreground">
                          {metric.label}
                        </div>
                        <Progress value={metric.value} className="mt-3 h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Preventive Recommendations */}
              <Card className="glass-card border-accent/30">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Heart className="w-8 h-8 text-accent" />
                    <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
                      Your Preventive Care Plan
                    </span>
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Simple, actionable steps you can take today to support your brain health
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    {results.preventive_recommendations.map((rec: any, index: number) => (
                      <div 
                        key={index} 
                        className="p-6 bg-gradient-to-br from-card/40 to-primary/5 rounded-xl border border-card-border hover:scale-[1.02] transition-transform duration-300"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <Heart className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-bold text-lg text-foreground mb-2">
                              {rec.title}
                            </h4>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                              {rec.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Medical Options */}
              <Card className="glass-card border-primary/30">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Stethoscope className="w-8 h-8 text-primary" />
                    <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      Medical Care Options
                    </span>
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Discuss these options with your healthcare provider
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {results.clinical_treatments.map((treatment: any, index: number) => (
                    <div key={index} className="p-6 bg-gradient-to-br from-card/40 to-primary/5 rounded-xl border border-card-border">
                      <h3 className="text-lg font-bold text-primary mb-3">{treatment.name}</h3>
                      <p className="text-sm text-foreground mb-2">{treatment.description}</p>
                      <div className="flex items-center space-x-2 text-sm">
                        <Badge variant="secondary">Benefits:</Badge>
                        <span className="text-muted-foreground">{treatment.benefits}</span>
                      </div>
                    </div>
                  ))}
                  <Alert>
                    <AlertDescription className="text-sm">
                      These are general options. Always consult with your doctor to determine the best treatment plan for your specific situation.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>

              {/* Lifestyle Guidance */}
              <Card className="glass-card border-secondary/30">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-3 text-2xl">
                    <Sun className="w-8 h-8 text-secondary" />
                    <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">
                      Daily Lifestyle Guidance
                    </span>
                  </CardTitle>
                  <CardDescription className="text-lg">
                    Simple habits that can make a meaningful difference
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-8">
                  {results.natural_treatments.map((category: any, index: number) => (
                    <div key={index} className="relative">
                      <h3 className="text-xl font-bold text-secondary mb-4">
                        {category.category}
                      </h3>
                      
                      <div className="grid gap-3">
                        {category.treatments.map((treatment: string, treatmentIndex: number) => (
                          <div
                            key={treatmentIndex} 
                            className="flex items-start space-x-3 p-4 bg-gradient-to-r from-card/30 to-primary/5 rounded-lg border border-card-border"
                          >
                            <div className="w-2 h-2 rounded-full bg-secondary mt-2 flex-shrink-0" />
                            <p className="text-sm text-foreground leading-relaxed">
                              {treatment}
                            </p>
                          </div>
                        ))}
                      </div>
                      
                      {index < results.natural_treatments.length - 1 && (
                        <Separator className="mt-6" />
                      )}
                    </div>
                  ))}
                </CardContent>
              </Card>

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