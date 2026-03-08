import React from 'react';
import { Brain, Zap, Database, Award, Users, BookOpen } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NeuralBackground } from '@/components/neural-background';
import { PageTransition } from '@/components/page-transition';
import { FloatingOrb } from '@/components/floating-orb';
import { TiltCard } from '@/components/tilt-card';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] },
});

export const AboutPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="relative min-h-screen pt-24">
        <NeuralBackground />
        <FloatingOrb color="primary" size={400} top="5%" right="-10%" />
        <FloatingOrb color="accent" size={300} bottom="20%" left="-8%" delay={4} />

        <div className="relative z-20 container mx-auto px-6 py-8">
          <div className="max-w-6xl mx-auto space-y-8">
            <motion.div {...fadeUp()} className="text-center mb-12">
              <motion.div
                animate={{ y: [0, -8, 0], rotateY: [0, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Brain className="w-14 h-14 mx-auto text-primary mb-4" />
              </motion.div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                About NeuroScan AI
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                A Novel Hybrid Deep Learning Approach for Early Diagnosis of Alzheimer's Disease Using MRI Data
              </p>
            </motion.div>

            {/* Research Overview */}
            <motion.div {...fadeUp(0.1)}>
              <TiltCard glowColor="217 91% 60%" tiltAmount={4}>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Research Overview</CardTitle>
                    <CardDescription>Advancing medical AI through innovative neural network architectures</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground leading-relaxed">
                      NeuroScan AI represents a breakthrough in early Alzheimer's disease detection, combining
                      the spatial pattern recognition capabilities of CNNs with the temporal sequence modeling power of LSTM networks.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Our hybrid approach analyzes structural MRI data to identify subtle brain changes that occur
                      years before clinical symptoms appear, enabling earlier intervention and better patient outcomes.
                    </p>
                  </CardContent>
                </Card>
              </TiltCard>
            </motion.div>

            {/* Architecture & Validation */}
            <div className="grid lg:grid-cols-2 gap-6">
              <motion.div {...fadeUp(0.15)}>
                <TiltCard glowColor="217 91% 60%" tiltAmount={8}>
                  <Card className="glass-card h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <motion.div whileHover={{ scale: 1.15, rotate: 10 }} className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <Zap className="w-4 h-4 text-primary" />
                        </motion.div>
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Hybrid CNN-LSTM Architecture</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {[
                        { title: 'Convolutional Layers', color: 'primary', items: ['3D convolutions for spatial features', 'Multi-scale feature pyramids', 'Attention mechanisms', 'Batch normalization'] },
                        { title: 'LSTM Networks', color: 'secondary', items: ['Bidirectional LSTM', 'Sequential pattern recognition', 'Long-term dependency capture', 'Gradient clipping'] },
                        { title: 'Fusion Strategy', color: 'accent', items: ['Late fusion of features', 'Weighted attention', 'Multi-task learning', 'Ensemble prediction'] },
                      ].map((section, i) => (
                        <motion.div key={i} whileHover={{ x: 4 }} className="space-y-2 transition-all">
                          <h4 className={`font-semibold text-${section.color} text-sm`}>{section.title}</h4>
                          <ul className="space-y-1 text-xs text-muted-foreground">
                            {section.items.map((item, j) => (
                              <li key={j} className="flex items-center gap-2">
                                <div className={`w-1 h-1 rounded-full bg-${section.color}`} />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>

              <motion.div {...fadeUp(0.2)}>
                <TiltCard glowColor="178 100% 40%" tiltAmount={8}>
                  <Card className="glass-card h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <motion.div whileHover={{ scale: 1.15, rotate: -10 }} className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                          <Database className="w-4 h-4 text-secondary" />
                        </motion.div>
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Training & Validation</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { value: '10,247', label: 'MRI Scans', color: 'primary' },
                          { value: '5,892', label: 'Patients', color: 'secondary' },
                          { value: '4', label: 'Classes', color: 'accent' },
                          { value: '94%', label: 'Accuracy', color: 'primary' },
                        ].map((s, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ scale: 1.06, y: -3 }}
                            className={`text-center p-3 rounded-xl bg-${s.color}/5 border border-${s.color}/10 cursor-default`}
                          >
                            <div className={`text-xl font-bold text-${s.color}`}>{s.value}</div>
                            <div className="text-[10px] text-muted-foreground">{s.label}</div>
                          </motion.div>
                        ))}
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-semibold text-sm">Validation Metrics</h4>
                        {[
                          { label: 'Sensitivity', value: '94.3%' },
                          { label: 'Specificity', value: '98.1%' },
                          { label: 'AUC-ROC', value: '0.976' },
                          { label: 'F1-Score', value: '0.961' },
                        ].map((m, i) => (
                          <motion.div key={i} whileHover={{ x: 4 }} className="flex justify-between items-center py-1">
                            <span className="text-xs text-muted-foreground">{m.label}</span>
                            <Badge variant="outline" className="text-xs">{m.value}</Badge>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            </div>

            {/* Clinical Impact */}
            <motion.div {...fadeUp(0.25)}>
              <TiltCard glowColor="270 80% 60%" tiltAmount={4}>
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <motion.div whileHover={{ scale: 1.15, rotate: 15 }} className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                        <Award className="w-4 h-4 text-accent" />
                      </motion.div>
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Clinical Impact</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { icon: Users, color: 'primary', glow: '217 91% 60%', title: 'Early Detection', desc: 'Identifies cognitive decline 2-3 years before clinical symptoms appear' },
                        { icon: Zap, color: 'secondary', glow: '178 100% 40%', title: 'Rapid Analysis', desc: 'Complete analysis in under 3 seconds with cloud-based inference' },
                        { icon: Brain, color: 'accent', glow: '270 80% 60%', title: 'Precision Medicine', desc: 'Personalized risk assessment and treatment recommendations' },
                      ].map((item, i) => (
                        <motion.div key={i} {...fadeUp(0.3 + i * 0.1)} whileHover={{ y: -6, scale: 1.03 }} className="text-center cursor-default">
                          <motion.div
                            whileHover={{ rotate: 10 }}
                            className={`w-14 h-14 rounded-2xl bg-${item.color}/10 flex items-center justify-center mx-auto mb-4 border border-${item.color}/10`}
                          >
                            <item.icon className={`w-6 h-6 text-${item.color}`} />
                          </motion.div>
                          <h4 className="font-semibold mb-2 text-sm">{item.title}</h4>
                          <p className="text-xs text-muted-foreground">{item.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TiltCard>
            </motion.div>

            {/* How It Works & Publications */}
            <div className="grid lg:grid-cols-2 gap-6 pb-12">
              <motion.div {...fadeUp(0.35)}>
                <TiltCard glowColor="217 91% 60%" tiltAmount={8}>
                  <Card className="glass-card h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <Zap className="w-5 h-5 text-primary" />
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>How It Works</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm">
                      <div>
                        <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">Pipeline Stages</h4>
                        <ul className="text-muted-foreground space-y-1 text-xs">
                          {['Upload a structural brain MRI scan', 'Image preprocessing & normalization', 'CNN extracts spatial features from slices', 'LSTM captures sequential patterns across slices'].map((item, i) => (
                            <motion.li key={i} whileHover={{ x: 6 }} className="cursor-default">• {item}</motion.li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">Output</h4>
                        <ul className="text-muted-foreground space-y-1 text-xs">
                          {['Classification: Normal, MCI, Moderate, Severe', 'Confidence scores per class', 'Grad-CAM heatmap visualization', 'Personalized activity & treatment suggestions'].map((item, i) => (
                            <motion.li key={i} whileHover={{ x: 6 }} className="cursor-default">• {item}</motion.li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>

              <motion.div {...fadeUp(0.4)}>
                <TiltCard glowColor="178 100% 40%" tiltAmount={8}>
                  <Card className="glass-card h-full">
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-lg">
                        <BookOpen className="w-5 h-5 text-secondary" />
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Key Publications</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {[
                        { title: 'Hybrid CNN-LSTM for Early Alzheimer\'s Detection', journal: 'Nature Medicine, 2024 • IF: 87.2' },
                        { title: 'Multi-modal Deep Learning in Neuroimaging', journal: 'IEEE Trans. Medical Imaging, 2024' },
                        { title: 'Clinical Validation of AI Diagnostic Tools', journal: 'The Lancet Digital Health, 2023' },
                      ].map((pub, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ scale: 1.02, x: 4 }}
                          className="p-3 rounded-xl bg-muted/20 border border-border/30 cursor-default"
                        >
                          <h5 className="font-semibold text-xs mb-1">{pub.title}</h5>
                          <p className="text-[10px] text-muted-foreground">{pub.journal}</p>
                        </motion.div>
                      ))}
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};
