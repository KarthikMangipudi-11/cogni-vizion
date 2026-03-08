import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Upload, Zap, Shield, BarChart3, ArrowRight, Info, Sparkles, Activity } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { NeuralBackground } from '@/components/neural-background';
import { PageTransition } from '@/components/page-transition';
import { FloatingOrb } from '@/components/floating-orb';
import { TiltCard } from '@/components/tilt-card';
import { motion } from 'framer-motion';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const features = [
  {
    icon: Zap,
    title: 'Hybrid CNN-LSTM',
    desc: 'Advanced neural network combining spatial and temporal analysis for maximum accuracy.',
    color: 'primary' as const,
    glow: '217 91% 60%',
  },
  {
    icon: Shield,
    title: '94% Accuracy',
    desc: 'Validated on extensive clinical datasets, outperforming traditional diagnostic methods.',
    color: 'secondary' as const,
    glow: '178 100% 40%',
  },
  {
    icon: BarChart3,
    title: 'Detailed Reports',
    desc: 'Comprehensive analysis with confidence scores, heatmaps, and clinical recommendations.',
    color: 'accent' as const,
    glow: '270 80% 60%',
  },
];

const stats = [
  { value: '94%', label: 'Accuracy', icon: Shield },
  { value: '10K+', label: 'Scans Analyzed', icon: Activity },
  { value: '<3s', label: 'Analysis Time', icon: Zap },
  { value: '4', label: 'Stage Detection', icon: Brain },
];

export const HomePage: React.FC = () => {
  return (
    <PageTransition>
      <div className="relative min-h-screen overflow-hidden">
        <NeuralBackground />
        <FloatingOrb color="primary" size={500} top="-10%" left="-10%" />
        <FloatingOrb color="secondary" size={400} top="60%" right="-15%" delay={3} />
        <FloatingOrb color="accent" size={350} bottom="-5%" left="30%" delay={5} />

        {/* Hero */}
        <section className="relative z-20 pt-32 pb-24 px-6">
          <div className="container mx-auto text-center max-w-5xl">
            <motion.div {...fadeUp(0)}>
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 cursor-default"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">AI-Powered Diagnostics</span>
              </motion.div>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="text-5xl md:text-7xl font-extrabold mb-6 leading-[1.1]"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                NeuroScan AI
              </span>
            </motion.h1>

            <motion.p {...fadeUp(0.2)} className="text-lg md:text-xl text-muted-foreground mb-4 font-medium max-w-2xl mx-auto">
              A Novel Hybrid Deep Learning Approach for
            </motion.p>
            <motion.p {...fadeUp(0.25)} className="text-2xl md:text-3xl font-bold text-primary mb-10">
              Early Alzheimer's Disease Diagnosis
            </motion.p>

            <motion.p {...fadeUp(0.3)} className="text-base text-muted-foreground mb-12 max-w-3xl mx-auto leading-relaxed">
              Leveraging advanced CNN-LSTM hybrid neural networks to analyze MRI scans
              with unprecedented accuracy, enabling early detection and intervention.
            </motion.p>

            <motion.div {...fadeUp(0.4)} className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="neural" size="lg" asChild>
                <Link to="/upload" className="flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  <span>Upload MRI Scan</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild className="border-border/50 hover:bg-muted/30">
                <Link to="/about" className="flex items-center gap-2">
                  <Info className="w-5 h-5" />
                  <span>Learn More</span>
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="relative z-20 px-6 pb-20">
          <div className="container mx-auto max-w-4xl">
            <TiltCard glowColor="217 91% 60%" tiltAmount={5}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-card p-6 grid grid-cols-2 md:grid-cols-4 gap-6"
              >
                {stats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.08, y: -4 }}
                    className="text-center cursor-default"
                  >
                    <s.icon className="w-5 h-5 mx-auto mb-2 text-primary" />
                    <div className="text-2xl md:text-3xl font-bold text-foreground">{s.value}</div>
                    <div className="text-xs text-muted-foreground font-medium">{s.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </TiltCard>
          </div>
        </section>

        {/* Features */}
        <section className="relative z-20 py-20 px-6">
          <div className="container mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                Advanced AI Technology
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Combining cutting-edge machine learning with medical expertise
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {features.map((f, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <TiltCard glowColor={f.glow} tiltAmount={10}>
                    <Card className="glass-card h-full group">
                      <CardHeader>
                        <motion.div
                          whileHover={{ scale: 1.15, rotate: 8 }}
                          transition={{ type: 'spring', stiffness: 400 }}
                          className={`w-12 h-12 rounded-xl bg-${f.color}/10 flex items-center justify-center mb-4 border border-${f.color}/20`}
                        >
                          <f.icon className={`w-6 h-6 text-${f.color}`} />
                        </motion.div>
                        <CardTitle className={`text-${f.color}`}>{f.title}</CardTitle>
                        <CardDescription>{f.desc}</CardDescription>
                      </CardHeader>
                    </Card>
                  </TiltCard>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative z-20 py-20 px-6 pb-32">
          <div className="container mx-auto text-center max-w-4xl">
            <TiltCard glowColor="217 91% 60%" tiltAmount={4}>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="neu-card p-12 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
                <div className="relative z-10">
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Ready to Get Started?
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Upload your MRI scan now and receive a comprehensive AI-powered analysis within seconds.
                  </p>
                  <Button variant="neural" size="lg" asChild>
                    <Link to="/upload" className="flex items-center gap-2">
                      <Upload className="w-5 h-5" />
                      <span>Begin Analysis</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </motion.div>
            </TiltCard>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
