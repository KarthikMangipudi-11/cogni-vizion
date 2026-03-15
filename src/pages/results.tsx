import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { ArrowLeft, Brain as BrainIcon, Heart, Activity, Shield, Lightbulb, Eye, Scan } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NeuralBackground } from '@/components/neural-background';
import { PageTransition } from '@/components/page-transition';
import { FloatingOrb } from '@/components/floating-orb';
import { TiltCard } from '@/components/tilt-card';
import { PerspectiveGrid } from '@/components/perspective-grid';
import { Floating3DElement } from '@/components/floating-3d-element';
import { HolographicBadge } from '@/components/holographic-badge';
import { motion } from 'framer-motion';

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
    if (!resultId) { setError('No result ID provided'); return; }
    setResults(null);
    const storedResults = sessionStorage.getItem('analysisResults');
    if (storedResults) {
      try {
        const parsed = JSON.parse(storedResults);
        const metrics = parsed.metrics || parsed.evaluation || {};
        const toNum = (v: any) => (v === null || v === undefined || isNaN(Number(v)) ? null : Number(v));
        const predictedClass = parsed.prediction || parsed.predicted_class || 'Normal';
        const stageRecs = recommendationsByStage[predictedClass] || recommendationsByStage['Normal'];
        const dynamicRecommendations: RecommendationSection[] = [
          { category: 'Physical & Mental Activities', items: stageRecs.physical },
          { category: 'Treatment Suggestions', items: stageRecs.treatment },
        ];
        const formatted = {
          predicted_class: predictedClass,
          description: parsed.prediction_description || '',
          original_image: parsed.original_image ? (parsed.original_image.startsWith('http') ? parsed.original_image : `${API_BASE}${parsed.original_image}`) : null,
          gradcam_image: parsed.highlighted_image ? (parsed.highlighted_image.startsWith('http') ? parsed.highlighted_image : `${API_BASE}${parsed.highlighted_image}`) : null,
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
    } else { setError('No analysis data found'); }
  }, [searchParams]);

  const metricsData = [
    { label: 'Accuracy', value: results?.accuracy, icon: Shield, color: 'primary', glow: '217 91% 60%' },
    { label: 'Precision', value: results?.precision, icon: Activity, color: 'secondary', glow: '178 100% 40%' },
    { label: 'Recall', value: results?.recall, icon: BrainIcon, color: 'accent', glow: '270 80% 60%' },
    { label: 'F1-Score', value: results?.f1_score, icon: Lightbulb, color: 'primary', glow: '217 91% 60%' },
  ];

  return (
    <PageTransition>
      <div className="relative min-h-screen pt-20">
        <NeuralBackground />
        <PerspectiveGrid />
        <FloatingOrb color="primary" size={400} top="5%" left="-10%" />
        <FloatingOrb color="secondary" size={350} bottom="10%" right="-10%" delay={3} />

        <div className="relative z-20 container mx-auto px-6 py-12">
          <div className="max-w-7xl mx-auto space-y-10">

            {error && (
              <motion.div initial={{ opacity: 0, y: 20, rotateX: -10 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} style={{ perspective: '800px' }}>
                <Card className="glass-card border-destructive/30">
                  <CardContent className="pt-8 text-center space-y-4">
                    <p className="text-destructive font-medium">{error}</p>
                    <Button asChild variant="outline">
                      <Link to="/upload"><ArrowLeft className="w-5 h-5 mr-2" />Back to Upload</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {results && (
              <>
                {/* Header */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center space-y-4"
                >
                  <HolographicBadge>
                    <BrainIcon className="w-4 h-4 text-primary" />
                    <span className="text-base font-semibold text-primary">
                      {results.predicted_class || 'Analysis'}
                    </span>
                  </HolographicBadge>
                  <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Analysis Results
                  </h1>
                  {results.description && (
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{results.description}</p>
                  )}
                </motion.div>

                {/* Metrics */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                  {metricsData.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0.8, rotateY: -20 }}
                      animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                      transition={{ delay: 0.15 + i * 0.1, type: 'spring', stiffness: 150 }}
                      style={{ perspective: '800px' }}
                    >
                      <TiltCard glowColor={m.glow} tiltAmount={14} scale={1.05}>
                        <div className={`neu-card p-5 text-center group hover:border-${m.color}/30 transition-all`}>
                          <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-primary/5 blur-2xl group-hover:bg-primary/10 transition-all duration-500" />
                          <Floating3DElement delay={i * 0.3} duration={5} rotateRange={10}>
                            <motion.div
                              whileHover={{ scale: 1.25, rotate: 15 }}
                              className={`w-10 h-10 mx-auto mb-2 rounded-xl bg-${m.color}/10 flex items-center justify-center border border-${m.color}/20
                                shadow-[0_6px_16px_hsl(var(--${m.color})/0.15)]`}
                            >
                              <m.icon className={`w-5 h-5 text-${m.color}`} style={{ transform: 'translateZ(6px)' }} />
                            </motion.div>
                          </Floating3DElement>
                          <div className={`text-3xl font-bold text-${m.color} relative z-10`} style={{ transform: 'translateZ(8px)' }}>
                            {typeof m.value === 'number'
                              ? `${(m.value <= 1 ? m.value * 100 : m.value).toFixed(1)}%`
                              : 'N/A'}
                          </div>
                          <div className="text-xs text-muted-foreground font-semibold mt-1">{m.label}</div>
                        </div>
                      </TiltCard>
                    </motion.div>
                  ))}
                </motion.div>

                {/* MRI Images */}
                <motion.div
                  initial={{ opacity: 0, y: 20, rotateX: -5 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
                  style={{ perspective: '1200px' }}
                >
                  <TiltCard glowColor="217 91% 60%" tiltAmount={4} scale={1.01}>
                    <Card className="glass-card p-8 group">
                      <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-primary/5 blur-3xl group-hover:bg-primary/8 transition-all duration-700" />
                      <div className="grid md:grid-cols-2 gap-8 relative z-10">
                        {/* Original */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 justify-center">
                            <Floating3DElement duration={5} rotateRange={8}>
                              <div className="w-8 h-8 rounded-lg bg-muted/20 flex items-center justify-center border border-border/30 shadow-[0_4px_12px_hsla(0,0%,0%,0.2)]">
                                <Eye className="w-4 h-4 text-muted-foreground" style={{ transform: 'translateZ(4px)' }} />
                              </div>
                            </Floating3DElement>
                            <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Original MRI</h2>
                          </div>
                          <motion.div
                            whileHover={{ scale: 1.03, rotateY: 3 }}
                            style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
                            className="relative rounded-2xl overflow-hidden border border-border/50 bg-background/30
                              shadow-[0_12px_40px_hsla(0,0%,0%,0.4),0_0_30px_hsla(0,0%,0%,0.2)]"
                          >
                            {results.original_image ? (
                              <img src={results.original_image} alt="Original MRI" className="w-full h-auto object-contain" style={{ minHeight: '350px' }}
                                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                              />
                            ) : (
                              <div className="flex items-center justify-center h-[350px] text-muted-foreground">Original image not available</div>
                            )}
                          </motion.div>
                        </div>

                        {/* Analyzed */}
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 justify-center">
                            <Floating3DElement duration={5} rotateRange={8} delay={0.3}>
                              <div className="w-8 h-8 rounded-lg bg-destructive/10 flex items-center justify-center border border-destructive/20 shadow-[0_4px_12px_hsl(var(--destructive)/0.15)]">
                                <Scan className="w-4 h-4 text-destructive" style={{ transform: 'translateZ(4px)' }} />
                              </div>
                            </Floating3DElement>
                            <h2 className="text-xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Analyzed MRI</h2>
                          </div>
                          <motion.div
                            whileHover={{ scale: 1.03, rotateY: -3 }}
                            style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
                            className="relative rounded-2xl overflow-hidden border border-destructive/30 bg-background/30
                              shadow-[0_12px_40px_hsl(var(--destructive)/0.1),0_0_30px_hsla(0,0%,0%,0.2)]"
                          >
                            {results.gradcam_image ? (
                              <>
                                <img src={results.gradcam_image} alt="Analyzed MRI" className="w-full h-auto object-contain" style={{ minHeight: '350px' }}
                                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                                />
                                <motion.div
                                  initial={{ opacity: 0, x: 20, rotateY: 10 }}
                                  animate={{ opacity: 1, x: 0, rotateY: 0 }}
                                  className="absolute top-3 right-3 bg-destructive/80 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-semibold text-destructive-foreground
                                    shadow-[0_4px_12px_hsl(var(--destructive)/0.3)]"
                                >
                                  Affected Areas (Red)
                                </motion.div>
                              </>
                            ) : (
                              <div className="flex items-center justify-center h-[350px] text-muted-foreground">Analyzed image not available</div>
                            )}
                          </motion.div>
                          <p className="text-xs text-muted-foreground text-center">
                            Only Alzheimer's-affected regions are highlighted in red. Unaffected areas remain unchanged.
                          </p>
                        </div>
                      </div>
                    </Card>
                  </TiltCard>
                </motion.div>

                {/* Recommendations */}
                {results.clinical_recommendations?.map((section: RecommendationSection, idx: number) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 30, rotateX: -8 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.3 + idx * 0.12, type: 'spring', stiffness: 100 }}
                    style={{ perspective: '1200px' }}
                  >
                    <TiltCard glowColor={idx === 0 ? '178 100% 40%' : '217 91% 60%'} tiltAmount={4} scale={1.01}>
                      <Card className="glass-card group">
                        <div className={`absolute -top-16 ${idx === 0 ? '-left-16' : '-right-16'} w-48 h-48 rounded-full bg-${idx === 0 ? 'secondary' : 'primary'}/5 blur-3xl group-hover:bg-${idx === 0 ? 'secondary' : 'primary'}/10 transition-all duration-700`} />
                        <CardHeader className="relative z-10">
                          <CardTitle className="flex items-center gap-3 text-xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            <Floating3DElement duration={5} rotateRange={10}>
                              {section.category === 'Treatment Suggestions' ? (
                                <motion.div whileHover={{ scale: 1.2, rotate: 15 }} className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-[0_6px_16px_hsl(var(--primary)/0.15)]">
                                  <Heart className="w-5 h-5 text-primary" style={{ transform: 'translateZ(6px)' }} />
                                </motion.div>
                              ) : (
                                <motion.div whileHover={{ scale: 1.2, rotate: -15 }} className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_6px_16px_hsl(var(--secondary)/0.15)]">
                                  <BrainIcon className="w-5 h-5 text-secondary" style={{ transform: 'translateZ(6px)' }} />
                                </motion.div>
                              )}
                            </Floating3DElement>
                            {section.category}
                          </CardTitle>
                          <p className="text-sm text-muted-foreground ml-13">
                            {section.category === 'Treatment Suggestions'
                              ? `Recommended treatments for ${results.predicted_class}`
                              : `Activities tailored for ${results.predicted_class}`}
                          </p>
                        </CardHeader>
                        <CardContent className="relative z-10">
                          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {section.items.map((item, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 15, rotateY: -10 }}
                                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                                transition={{ delay: 0.4 + i * 0.06, type: 'spring', stiffness: 150 }}
                                whileHover={{
                                  y: -8,
                                  scale: 1.04,
                                  rotateY: 5,
                                  rotateX: -3,
                                }}
                                style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
                                className="neu-card p-4 hover:border-primary/20 transition-all duration-300 cursor-default group/item"
                              >
                                <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-primary/3 blur-xl group-hover/item:bg-primary/8 transition-all duration-500" />
                                <h4 className="font-semibold mb-2 flex items-center gap-2 text-sm relative z-10" style={{ transform: 'translateZ(6px)' }}>
                                  {section.category === 'Physical & Mental Activities' ? (
                                    <BrainIcon className="w-3.5 h-3.5 text-secondary flex-shrink-0" />
                                  ) : (
                                    <Heart className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                                  )}
                                  {item.title}
                                </h4>
                                <p className="text-xs text-muted-foreground leading-relaxed relative z-10">{item.description}</p>
                                {/* Bottom glow */}
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-primary/30 to-transparent opacity-0 group-hover/item:opacity-100 transition-opacity" />
                              </motion.div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </TiltCard>
                  </motion.div>
                ))}

                {/* Re-upload */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex justify-center pt-4 pb-12"
                >
                  <motion.div
                    whileHover={{ scale: 1.05, rotateX: 5 }}
                    whileTap={{ scale: 0.97 }}
                    style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
                  >
                    <Button variant="neural" size="lg" asChild>
                      <Link to="/upload" className="flex items-center gap-2">
                        <ArrowLeft className="w-5 h-5" />
                        Re-upload Another MRI
                      </Link>
                    </Button>
                  </motion.div>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default Results;
export { Results as ResultsPage };
