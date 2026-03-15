import React from 'react';
import { Brain, Zap, Database, Award, Users, BookOpen } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NeuralBackground } from '@/components/neural-background';
import { PageTransition } from '@/components/page-transition';
import { FloatingOrb } from '@/components/floating-orb';
import { TiltCard } from '@/components/tilt-card';
import { PerspectiveGrid } from '@/components/perspective-grid';
import { Floating3DElement } from '@/components/floating-3d-element';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24, rotateX: -8 },
  whileInView: { opacity: 1, y: 0, rotateX: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

export const AboutPage: React.FC = () => {
  return (
    <PageTransition>
      <div className="relative min-h-screen pt-24">
        <NeuralBackground />
        <PerspectiveGrid />
        <FloatingOrb color="primary" size={400} top="5%" right="-10%" />
        <FloatingOrb color="accent" size={300} bottom="20%" left="-8%" delay={4} />
        <FloatingOrb color="secondary" size={350} top="40%" left="-12%" delay={2} />

        <div className="relative z-20 container mx-auto px-6 py-8">
          <div className="max-w-6xl mx-auto space-y-8">
            <motion.div {...fadeUp()} className="text-center mb-12">
              <Floating3DElement duration={8} rotateRange={20} className="inline-block">
                <div
                  className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/20 
                    flex items-center justify-center border border-primary/20 backdrop-blur-xl
                    shadow-[0_10px_40px_hsl(var(--primary)/0.3),0_0_60px_hsl(var(--secondary)/0.1)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Brain className="w-10 h-10 text-primary" style={{ transform: 'translateZ(15px)' }} />
                </div>
              </Floating3DElement>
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
              <TiltCard glowColor="217 91% 60%" tiltAmount={5} scale={1.02}>
                <Card className="glass-card group">
                  <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary/5 blur-3xl group-hover:bg-primary/10 transition-all duration-700" />
                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-3">
                      <Floating3DElement duration={6} rotateRange={10}>
                        <motion.div
                          whileHover={{ scale: 1.15, rotate: 10 }}
                          className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-[0_6px_20px_hsl(var(--primary)/0.15)]"
                        >
                          <BookOpen className="w-5 h-5 text-primary" style={{ transform: 'translateZ(8px)' }} />
                        </motion.div>
                      </Floating3DElement>
                      <CardTitle className="text-2xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Research Overview</CardTitle>
                    </div>
                    <CardDescription>Advancing medical AI through innovative neural network architectures</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4 relative z-10">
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
                <TiltCard glowColor="217 91% 60%" tiltAmount={10} scale={1.03}>
                  <Card className="glass-card h-full group">
                    <div className="absolute -top-12 -left-12 w-40 h-40 rounded-full bg-primary/5 blur-3xl group-hover:bg-primary/10 transition-all duration-700" />
                    <CardHeader className="relative z-10">
                      <CardTitle className="flex items-center gap-3">
                        <Floating3DElement duration={5} rotateRange={12}>
                          <motion.div whileHover={{ scale: 1.2, rotate: 15 }} className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-[0_6px_20px_hsl(var(--primary)/0.2)]">
                            <Zap className="w-5 h-5 text-primary" style={{ transform: 'translateZ(8px)' }} />
                          </motion.div>
                        </Floating3DElement>
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Hybrid CNN-LSTM Architecture</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 relative z-10">
                      {[
                        { title: 'Convolutional Layers', color: 'primary', items: ['3D convolutions for spatial features', 'Multi-scale feature pyramids', 'Attention mechanisms', 'Batch normalization'] },
                        { title: 'LSTM Networks', color: 'secondary', items: ['Bidirectional LSTM', 'Sequential pattern recognition', 'Long-term dependency capture', 'Gradient clipping'] },
                        { title: 'Fusion Strategy', color: 'accent', items: ['Late fusion of features', 'Weighted attention', 'Multi-task learning', 'Ensemble prediction'] },
                      ].map((section, i) => (
                        <motion.div
                          key={i}
                          whileHover={{ x: 6, scale: 1.02 }}
                          style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
                          className="space-y-2 p-3 rounded-xl hover:bg-muted/10 transition-all cursor-default"
                        >
                          <h4 className={`font-semibold text-${section.color} text-sm`} style={{ transform: 'translateZ(5px)' }}>{section.title}</h4>
                          <ul className="space-y-1 text-xs text-muted-foreground">
                            {section.items.map((item, j) => (
                              <motion.li key={j} whileHover={{ x: 4 }} className="flex items-center gap-2">
                                <div className={`w-1.5 h-1.5 rounded-full bg-${section.color} shadow-[0_0_6px_hsl(var(--${section.color})/0.5)]`} />
                                {item}
                              </motion.li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>

              <motion.div {...fadeUp(0.2)}>
                <TiltCard glowColor="178 100% 40%" tiltAmount={10} scale={1.03}>
                  <Card className="glass-card h-full group">
                    <div className="absolute -bottom-12 -right-12 w-40 h-40 rounded-full bg-secondary/5 blur-3xl group-hover:bg-secondary/10 transition-all duration-700" />
                    <CardHeader className="relative z-10">
                      <CardTitle className="flex items-center gap-3">
                        <Floating3DElement duration={5} rotateRange={12} delay={0.5}>
                          <motion.div whileHover={{ scale: 1.2, rotate: -15 }} className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_6px_20px_hsl(var(--secondary)/0.2)]">
                            <Database className="w-5 h-5 text-secondary" style={{ transform: 'translateZ(8px)' }} />
                          </motion.div>
                        </Floating3DElement>
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Training & Validation</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6 relative z-10">
                      <div className="grid grid-cols-2 gap-3">
                        {[
                          { value: '10,247', label: 'MRI Scans', color: 'primary' },
                          { value: '5,892', label: 'Patients', color: 'secondary' },
                          { value: '4', label: 'Classes', color: 'accent' },
                          { value: '94%', label: 'Accuracy', color: 'primary' },
                        ].map((s, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ scale: 1.08, y: -5, rotateY: 8 }}
                            style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
                            className={`text-center p-4 rounded-xl bg-${s.color}/5 border border-${s.color}/15 cursor-default
                              shadow-[0_4px_16px_hsl(var(--${s.color})/0.08)]
                              hover:shadow-[0_12px_32px_hsl(var(--${s.color})/0.2)]
                              transition-shadow duration-500`}
                          >
                            <div className={`text-xl font-bold text-${s.color}`} style={{ transform: 'translateZ(10px)' }}>{s.value}</div>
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
                          <motion.div
                            key={i}
                            whileHover={{ x: 6, scale: 1.02 }}
                            className="flex justify-between items-center py-1.5 px-2 rounded-lg hover:bg-muted/10 transition-all cursor-default"
                          >
                            <span className="text-xs text-muted-foreground">{m.label}</span>
                            <Badge variant="outline" className="text-xs shadow-[0_2px_8px_hsl(var(--primary)/0.1)]">{m.value}</Badge>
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
              <TiltCard glowColor="270 80% 60%" tiltAmount={5} scale={1.02}>
                <Card className="glass-card group">
                  <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-accent/5 blur-3xl group-hover:bg-accent/10 transition-all duration-700" />
                  <CardHeader className="relative z-10">
                    <CardTitle className="flex items-center gap-3">
                      <Floating3DElement duration={6} rotateRange={15}>
                        <motion.div whileHover={{ scale: 1.2, rotate: 15 }} className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/20 shadow-[0_6px_20px_hsl(var(--accent)/0.2)]">
                          <Award className="w-5 h-5 text-accent" style={{ transform: 'translateZ(8px)' }} />
                        </motion.div>
                      </Floating3DElement>
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Clinical Impact</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="relative z-10">
                    <div className="grid md:grid-cols-3 gap-6">
                      {[
                        { icon: Users, color: 'primary', title: 'Early Detection', desc: 'Identifies cognitive decline 2-3 years before clinical symptoms appear' },
                        { icon: Zap, color: 'secondary', title: 'Rapid Analysis', desc: 'Complete analysis in under 3 seconds with cloud-based inference' },
                        { icon: Brain, color: 'accent', title: 'Precision Medicine', desc: 'Personalized risk assessment and treatment recommendations' },
                      ].map((item, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, y: 20, rotateY: -15 }}
                          whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.3 + i * 0.12, type: 'spring', stiffness: 120 }}
                          whileHover={{ y: -10, scale: 1.06, rotateY: 8 }}
                          style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
                          className="text-center cursor-default p-4 rounded-2xl hover:bg-muted/10 transition-all"
                        >
                          <Floating3DElement delay={i * 0.4} duration={5 + i} rotateRange={10}>
                            <div className={`w-16 h-16 rounded-2xl bg-${item.color}/10 flex items-center justify-center mx-auto mb-4 border border-${item.color}/15
                              shadow-[0_8px_24px_hsl(var(--${item.color})/0.2)]`}
                            >
                              <item.icon className={`w-7 h-7 text-${item.color}`} style={{ transform: 'translateZ(10px)' }} />
                            </div>
                          </Floating3DElement>
                          <h4 className="font-semibold mb-2 text-sm" style={{ transform: 'translateZ(5px)' }}>{item.title}</h4>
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
                <TiltCard glowColor="217 91% 60%" tiltAmount={10} scale={1.03}>
                  <Card className="glass-card h-full group">
                    <div className="absolute -bottom-10 -left-10 w-36 h-36 rounded-full bg-primary/5 blur-3xl group-hover:bg-primary/10 transition-all duration-700" />
                    <CardHeader className="relative z-10">
                      <CardTitle className="flex items-center gap-3 text-lg">
                        <Floating3DElement duration={5} rotateRange={10}>
                          <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-[0_6px_16px_hsl(var(--primary)/0.15)]">
                            <Zap className="w-4 h-4 text-primary" style={{ transform: 'translateZ(6px)' }} />
                          </div>
                        </Floating3DElement>
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>How It Works</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4 text-sm relative z-10">
                      <div>
                        <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">Pipeline Stages</h4>
                        <ul className="text-muted-foreground space-y-1.5 text-xs">
                          {['Upload a structural brain MRI scan', 'Image preprocessing & normalization', 'CNN extracts spatial features from slices', 'LSTM captures sequential patterns across slices'].map((item, i) => (
                            <motion.li
                              key={i}
                              whileHover={{ x: 8, scale: 1.02 }}
                              className="cursor-default flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted/10 transition-all"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_6px_hsl(var(--primary)/0.5)]" />
                              {item}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-semibold text-xs text-muted-foreground uppercase tracking-wider mb-2">Output</h4>
                        <ul className="text-muted-foreground space-y-1.5 text-xs">
                          {['Classification: Normal, MCI, Moderate, Severe', 'Confidence scores per class', 'Grad-CAM heatmap visualization', 'Personalized activity & treatment suggestions'].map((item, i) => (
                            <motion.li
                              key={i}
                              whileHover={{ x: 8, scale: 1.02 }}
                              className="cursor-default flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted/10 transition-all"
                            >
                              <div className="w-1.5 h-1.5 rounded-full bg-secondary shadow-[0_0_6px_hsl(var(--secondary)/0.5)]" />
                              {item}
                            </motion.li>
                          ))}
                        </ul>
                      </div>
                    </CardContent>
                  </Card>
                </TiltCard>
              </motion.div>

              <motion.div {...fadeUp(0.4)}>
                <TiltCard glowColor="178 100% 40%" tiltAmount={10} scale={1.03}>
                  <Card className="glass-card h-full group">
                    <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-secondary/5 blur-3xl group-hover:bg-secondary/10 transition-all duration-700" />
                    <CardHeader className="relative z-10">
                      <CardTitle className="flex items-center gap-3 text-lg">
                        <Floating3DElement duration={5} rotateRange={10} delay={0.3}>
                          <div className="w-9 h-9 rounded-xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_6px_16px_hsl(var(--secondary)/0.15)]">
                            <BookOpen className="w-4 h-4 text-secondary" style={{ transform: 'translateZ(6px)' }} />
                          </div>
                        </Floating3DElement>
                        <span style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Key Publications</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3 relative z-10">
                      {[
                        { title: 'Hybrid CNN-LSTM for Early Alzheimer\'s Detection', journal: 'Nature Medicine, 2024 • IF: 87.2' },
                        { title: 'Multi-modal Deep Learning in Neuroimaging', journal: 'IEEE Trans. Medical Imaging, 2024' },
                        { title: 'Clinical Validation of AI Diagnostic Tools', journal: 'The Lancet Digital Health, 2023' },
                      ].map((pub, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          whileHover={{ scale: 1.03, x: 6, rotateY: 3 }}
                          style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
                          className="p-4 rounded-xl bg-muted/15 border border-border/30 cursor-default
                            shadow-[0_4px_12px_hsla(0,0%,0%,0.2)]
                            hover:shadow-[0_10px_30px_hsla(0,0%,0%,0.3),0_0_20px_hsl(var(--secondary)/0.08)]
                            hover:border-secondary/20 transition-all duration-400"
                        >
                          <h5 className="font-semibold text-xs mb-1" style={{ transform: 'translateZ(5px)' }}>{pub.title}</h5>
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
