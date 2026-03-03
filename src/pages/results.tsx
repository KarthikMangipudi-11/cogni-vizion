import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Brain as BrainIcon, Heart, Activity, Shield, Lightbulb, Apple } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NeuralBackground } from '@/components/neural-background';

interface RecommendationItem {
  title: string;
  description: string;
}

interface RecommendationSection {
  category: string;
  items: RecommendationItem[];
}

// Prediction-specific recommendation pools
const recommendationsByStage: Record<string, { physical: RecommendationItem[]; treatment: RecommendationItem[] }> = {
  'Normal': {
    physical: [
      { title: 'Brain Exercises', description: 'Daily puzzles, Sudoku, and memory games to maintain sharp cognition.' },
      { title: 'Aerobic Exercise', description: '30 minutes of brisk walking, swimming, or cycling 5 days a week.' },
      { title: 'Social Engagement', description: 'Regular social activities, group hobbies, and community involvement.' },
      { title: 'Learning New Skills', description: 'Take up a musical instrument, new language, or creative hobby.' },
      { title: 'Meditation Practice', description: '15-20 minutes daily mindfulness meditation for stress reduction.' },
      { title: 'Reading & Writing', description: 'Read diverse material and journal regularly to exercise language centers.' },
    ],
    treatment: [
      { title: 'Mediterranean Diet', description: 'Follow a diet rich in fish, olive oil, vegetables, and whole grains.' },
      { title: 'Quality Sleep', description: 'Maintain 7-8 hours of consistent, restorative sleep each night.' },
      { title: 'Regular Checkups', description: 'Annual cognitive screenings and cardiovascular health monitoring.' },
      { title: 'Omega-3 Supplements', description: 'Consider fish oil supplements for brain cell membrane health.' },
      { title: 'Hydration', description: 'Drink 8+ glasses of water daily for optimal brain function.' },
      { title: 'Stress Management', description: 'Practice yoga, deep breathing, or progressive muscle relaxation.' },
    ],
  },
  'MCI': {
    physical: [
      { title: 'Memory Training', description: 'Structured memory exercises using spaced repetition and mnemonic techniques.' },
      { title: 'Guided Yoga', description: 'Gentle yoga sessions focusing on balance, coordination, and mindful movement.' },
      { title: 'Music Therapy', description: 'Listen to familiar music and try playing simple instruments to stimulate recall.' },
      { title: 'Walking Groups', description: 'Join organized walking groups for combined physical and social benefits.' },
      { title: 'Art Therapy', description: 'Engage in painting, drawing, or crafts to activate visual-spatial processing.' },
      { title: 'Cognitive Rehabilitation', description: 'Work with a specialist on targeted exercises for attention and memory.' },
    ],
    treatment: [
      { title: 'MIND Diet', description: 'Follow the MIND diet combining Mediterranean and DASH approaches for brain health.' },
      { title: 'Vitamin B12 & D', description: 'Test levels and supplement B12 and vitamin D under medical guidance.' },
      { title: 'Sleep Hygiene Protocol', description: 'Strict sleep schedule, dark room, no screens 1 hour before bed.' },
      { title: 'Blood Pressure Control', description: 'Monitor and manage blood pressure to protect cerebral blood vessels.' },
      { title: 'Cognitive Therapy Sessions', description: 'Regular sessions with a neuropsychologist for early intervention strategies.' },
      { title: 'Antioxidant-Rich Foods', description: 'Increase intake of berries, leafy greens, and nuts to combat oxidative stress.' },
    ],
  },
  'Moderate Dementia': {
    physical: [
      { title: 'Supervised Exercise', description: 'Light, supervised physical activities like chair exercises or gentle stretching.' },
      { title: 'Reminiscence Therapy', description: 'Use photos, music, and familiar objects to stimulate long-term memory.' },
      { title: 'Sensory Stimulation', description: 'Aromatherapy, textured objects, and calming sounds for neural engagement.' },
      { title: 'Simple Gardening', description: 'Light gardening activities for motor skills and connection with nature.' },
      { title: 'Guided Breathing', description: 'Structured deep breathing exercises to reduce agitation and anxiety.' },
      { title: 'Pet Interaction', description: 'Supervised time with therapy animals to improve mood and reduce stress.' },
    ],
    treatment: [
      { title: 'Medication Management', description: 'Consult neurologist for cholinesterase inhibitors or memantine therapy.' },
      { title: 'Structured Daily Routine', description: 'Maintain consistent daily schedules to reduce confusion and anxiety.' },
      { title: 'Caregiver Support', description: 'Establish a support network and consider professional caregiving assistance.' },
      { title: 'Nutritional Support', description: 'Ensure adequate calorie and nutrient intake with easy-to-eat balanced meals.' },
      { title: 'Fall Prevention', description: 'Modify home environment with grab bars, non-slip mats, and proper lighting.' },
      { title: 'Regular Neurological Visits', description: 'Monthly check-ins with a neurologist to monitor progression and adjust treatment.' },
    ],
  },
  'Severe Dementia': {
    physical: [
      { title: 'Gentle Movement', description: 'Assisted range-of-motion exercises to maintain joint flexibility.' },
      { title: 'Music & Sound Therapy', description: 'Calming music and familiar sounds to provide comfort and reduce agitation.' },
      { title: 'Tactile Stimulation', description: 'Soft textures, hand massage, and comfort objects for sensory connection.' },
      { title: 'Familiar Voices', description: 'Regular exposure to familiar voices and recorded family messages.' },
      { title: 'Light Exposure', description: 'Natural light therapy to maintain circadian rhythm and improve mood.' },
      { title: 'Comfort-Focused Care', description: 'Prioritize comfort, dignity, and quality of life in all activities.' },
    ],
    treatment: [
      { title: 'Palliative Care Planning', description: 'Work with healthcare team on comprehensive comfort-focused care plan.' },
      { title: 'Symptom Management', description: 'Address pain, agitation, and sleep disturbances with appropriate interventions.' },
      { title: '24/7 Care Support', description: 'Arrange round-the-clock professional caregiving or memory care facility.' },
      { title: 'Swallowing Assessment', description: 'Regular evaluation by speech therapist to prevent aspiration risks.' },
      { title: 'Skin & Mobility Care', description: 'Prevent pressure sores with regular repositioning and skin care protocols.' },
      { title: 'Family Counseling', description: 'Support for family members coping with advanced dementia caregiving.' },
    ],
  },
};

const Results = () => {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  const API_BASE =
    process.env.NODE_ENV === 'development'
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
        const parsed = JSON.parse(storedResults);
        const metrics = parsed.metrics || parsed.evaluation || {};
        const toNum = (v: any) => (v === null || v === undefined || isNaN(Number(v)) ? null : Number(v));

        // Get prediction class and match to stage-specific recommendations
        const predictedClass = parsed.prediction || parsed.predicted_class || 'Normal';
        const stageRecs = recommendationsByStage[predictedClass] || recommendationsByStage['Normal'];

        const dynamicRecommendations: RecommendationSection[] = [
          { category: 'Physical & Mental Activities', items: stageRecs.physical },
          { category: 'Treatment Suggestions', items: stageRecs.treatment },
        ];

        const formatted = {
          predicted_class: predictedClass,
          description: parsed.prediction_description || '',
          original_image: parsed.original_image
            ? parsed.original_image.startsWith('http')
              ? parsed.original_image
              : `${API_BASE}${parsed.original_image}`
            : null,
          gradcam_image: parsed.highlighted_image
            ? parsed.highlighted_image.startsWith('http')
              ? parsed.highlighted_image
              : `${API_BASE}${parsed.highlighted_image}`
            : null,
          accuracy: toNum(parsed.accuracy || metrics.accuracy),
          precision: toNum(parsed.precision || metrics.precision),
          recall: toNum(parsed.recall || metrics.sensitivity || parsed.tpr || metrics.recall),
          f1_score: toNum(parsed.f1_score || parsed.f1 || metrics.f1_score),
          clinical_recommendations: dynamicRecommendations,
        };

        setResults(formatted);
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
              {/* Header */}
              <div className="text-center space-y-4">
                <Badge className="text-xl px-6 py-3 bg-gradient-to-r from-primary/20 to-secondary/20 border-2 border-primary/40">
                  {results.predicted_class || 'Analysis'}
                </Badge>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  Analysis Results
                </h1>
                {results.description && (
                  <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{results.description}</p>
                )}
              </div>

              {/* MRI Section */}
              <Card className="glass-card p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Original MRI */}
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-center">Original MRI</h2>
                    <div className="relative rounded-xl overflow-hidden border-2 border-card-border shadow-2xl bg-black/20">
                      {results.original_image ? (
                        <img
                          src={results.original_image}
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

                  {/* Analyzed MRI */}
                  <div className="space-y-4">
                    <h2 className="text-3xl font-bold text-center">Analyzed MRI</h2>
                    <div className="relative rounded-xl overflow-hidden border-2 border-destructive/50 shadow-2xl bg-black/20">
                      {results.gradcam_image ? (
                        <>
                          <img
                            src={results.gradcam_image}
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

                {/* Metrics */}
                <div className="mt-8 flex flex-wrap justify-center gap-6">
                  {[
                    { label: 'Accuracy', value: results.accuracy, color: 'text-primary', bg: 'from-primary/10 to-primary/20', border: 'border-primary/30', icon: Shield },
                    { label: 'Precision', value: results.precision, color: 'text-secondary', bg: 'from-secondary/10 to-secondary/20', border: 'border-secondary/30', icon: Activity },
                    { label: 'Recall', value: results.recall, color: 'text-accent', bg: 'from-accent/10 to-accent/20', border: 'border-accent/30', icon: BrainIcon },
                    { label: 'F1-Score', value: results.f1_score, color: 'text-primary', bg: 'from-primary/10 to-primary/20', border: 'border-primary/30', icon: Lightbulb },
                  ].map((metric, i) => (
                    <div key={i} className={`text-center px-8 py-4 rounded-xl bg-gradient-to-br ${metric.bg} border ${metric.border} min-w-[140px]`}>
                      <metric.icon className={`w-5 h-5 mx-auto mb-2 ${metric.color}`} />
                      <div className={`text-3xl font-bold ${metric.color}`}>
                        {typeof metric.value === 'number'
                          ? `${(metric.value <= 1 ? metric.value * 100 : metric.value).toFixed(1)}%`
                          : 'N/A'}
                      </div>
                      <div className="text-xs text-muted-foreground font-semibold mt-1">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </Card>

              {/* Clinical Recommendations */}
              {results.clinical_recommendations?.map((section: RecommendationSection, idx: number) => (
                <Card key={idx} className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      {section.category === 'Treatment Suggestions' ? (
                        <Heart className="w-7 h-7 text-primary" />
                      ) : (
                        <BrainIcon className="w-7 h-7 text-secondary" />
                      )}
                      {section.category}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                      {section.category === 'Treatment Suggestions'
                        ? `Recommended treatments and lifestyle changes for ${results.predicted_class}`
                        : `Activities tailored for ${results.predicted_class} to support cognitive health`}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {section.items.map((item, i) => (
                        <div key={i} className="p-4 rounded-xl bg-gradient-to-br from-muted/30 to-muted/10 border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg">
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            {section.category === 'Physical & Mental Activities' ? (
                              <BrainIcon className="w-4 h-4 text-secondary flex-shrink-0" />
                            ) : (
                              <Heart className="w-4 h-4 text-primary flex-shrink-0" />
                            )}
                            {item.title}
                          </h4>
                          <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Re-upload */}
              <div className="flex justify-center pt-8 pb-12">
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
