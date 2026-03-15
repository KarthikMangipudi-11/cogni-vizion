import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Upload, Zap, Shield, BarChart3, ArrowRight, Info, Sparkles, Activity, Layers, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { NeuralBackground } from '@/components/neural-background';
import { PageTransition } from '@/components/page-transition';
import { FloatingOrb } from '@/components/floating-orb';
import { TiltCard } from '@/components/tilt-card';
import { PerspectiveGrid } from '@/components/perspective-grid';
import { HolographicBadge } from '@/components/holographic-badge';
import { Floating3DElement } from '@/components/floating-3d-element';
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

const workflow = [
  { icon: Upload, title: 'Upload MRI', desc: 'Drag & drop your brain MRI scan', color: 'primary' },
  { icon: Layers, title: 'AI Processing', desc: 'CNN-LSTM hybrid analysis', color: 'secondary' },
  { icon: Eye, title: 'Grad-CAM', desc: 'Visual attention heatmaps', color: 'accent' },
  { icon: BarChart3, title: 'Results', desc: 'Detailed diagnostic report', color: 'primary' },
];

export const HomePage: React.FC = () => {
  return (
    <PageTransition>
      <div className="relative min-h-screen overflow-hidden">
        <NeuralBackground />
        <PerspectiveGrid />
        <FloatingOrb color="primary" size={500} top="-10%" left="-10%" />
        <FloatingOrb color="secondary" size={400} top="60%" right="-15%" delay={3} />
        <FloatingOrb color="accent" size={350} bottom="-5%" left="30%" delay={5} />

        {/* Hero */}
        <section className="relative z-20 pt-32 pb-24 px-6">
          <div className="container mx-auto text-center max-w-5xl">
            <motion.div {...fadeUp(0)}>
              <HolographicBadge>
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">AI-Powered Diagnostics</span>
              </HolographicBadge>
            </motion.div>

            <motion.div {...fadeUp(0.1)} className="mt-8 mb-6">
              {/* 3D floating brain icon */}
              <Floating3DElement duration={8} rotateRange={20} className="inline-block mb-6">
                <div
                  className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-primary/20 via-secondary/15 to-accent/20 
                    flex items-center justify-center border border-primary/20 backdrop-blur-xl
                    shadow-[0_10px_50px_hsl(var(--primary)/0.3),0_0_80px_hsl(var(--secondary)/0.1)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Brain className="w-12 h-12 text-primary" style={{ transform: 'translateZ(20px)' }} />
                </div>
              </Floating3DElement>

              <h1
                className="text-5xl md:text-7xl font-extrabold leading-[1.1]"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent drop-shadow-[0_0_30px_hsl(var(--primary)/0.3)]">
                  NeuroScan AI
                </span>
              </h1>
            </motion.div>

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
              <motion.div
                whileHover={{ scale: 1.05, rotateX: 5, rotateY: -3 }}
                whileTap={{ scale: 0.97 }}
                style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
              >
                <Button variant="neural" size="lg" asChild>
                  <Link to="/upload" className="flex items-center gap-2">
                    <Upload className="w-5 h-5" />
                    <span>Upload MRI Scan</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05, rotateX: -3, rotateY: 5 }}
                whileTap={{ scale: 0.97 }}
                style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
              >
                <Button variant="outline" size="lg" asChild className="border-border/50 hover:bg-muted/30">
                  <Link to="/about" className="flex items-center gap-2">
                    <Info className="w-5 h-5" />
                    <span>Learn More</span>
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Stats bar */}
        <section className="relative z-20 px-6 pb-20">
          <div className="container mx-auto max-w-4xl">
            <TiltCard glowColor="217 91% 60%" tiltAmount={5}>
              <motion.div
                initial={{ opacity: 0, y: 30, rotateX: -10 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
                className="glass-card p-6 grid grid-cols-2 md:grid-cols-4 gap-6"
              >
                {stats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1, type: 'spring', stiffness: 200 }}
                    whileHover={{
                      scale: 1.12,
                      y: -8,
                      rotateY: 10,
                      boxShadow: '0 15px 30px hsl(var(--primary) / 0.2)',
                    }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="text-center cursor-default p-3 rounded-xl transition-colors hover:bg-primary/5"
                  >
                    <s.icon className="w-5 h-5 mx-auto mb-2 text-primary" style={{ transform: 'translateZ(15px)' }} />
                    <div className="text-2xl md:text-3xl font-bold text-foreground" style={{ transform: 'translateZ(10px)' }}>{s.value}</div>
                    <div className="text-xs text-muted-foreground font-medium">{s.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </TiltCard>
          </div>
        </section>

        {/* How it works - 3D pipeline */}
        <section className="relative z-20 py-16 px-6">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              >
                How It Works
              </h2>
              <p className="text-muted-foreground">Four-stage AI analysis pipeline</p>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {workflow.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40, rotateX: -20 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, type: 'spring', stiffness: 150 }}
                  whileHover={{
                    y: -12,
                    rotateX: 8,
                    rotateY: -5,
                    scale: 1.05,
                  }}
                  style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
                  className="relative"
                >
                  <div className="glass-card p-6 text-center h-full relative overflow-hidden group">
                    {/* Step number */}
                    <div
                      className="absolute top-2 right-3 text-4xl font-black text-primary/5 group-hover:text-primary/10 transition-colors"
                      style={{ transform: 'translateZ(5px)' }}
                    >
                      {i + 1}
                    </div>
                    <Floating3DElement delay={i * 0.5} duration={5 + i} rotateRange={10} className="mb-3">
                      <div className={`w-14 h-14 mx-auto rounded-2xl bg-${step.color}/10 border border-${step.color}/20 
                        flex items-center justify-center
                        shadow-[0_8px_24px_hsl(var(--${step.color})/0.15)]`}
                      >
                        <step.icon className={`w-6 h-6 text-${step.color}`} />
                      </div>
                    </Floating3DElement>
                    <h3 className="font-bold text-sm mb-1" style={{ transform: 'translateZ(8px)' }}>{step.title}</h3>
                    <p className="text-xs text-muted-foreground">{step.desc}</p>

                    {/* Bottom glow line */}
                    <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-${step.color}/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`} />
                  </div>
                </motion.div>
              ))}
            </div>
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
                  initial={{ opacity: 0, y: 40, rotateY: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, type: 'spring', stiffness: 120 }}
                >
                  <TiltCard glowColor={f.glow} tiltAmount={12} scale={1.04}>
                    <Card className="glass-card h-full group relative overflow-hidden">
                      {/* 3D depth layers */}
                      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div
                        className={`absolute -top-10 -right-10 w-32 h-32 rounded-full bg-${f.color}/5 blur-3xl group-hover:bg-${f.color}/10 transition-all duration-500`}
                      />
                      <CardHeader className="relative z-10">
                        <Floating3DElement delay={i * 0.3} duration={6} rotateRange={12}>
                          <motion.div
                            whileHover={{ scale: 1.2, rotate: 12 }}
                            transition={{ type: 'spring', stiffness: 400 }}
                            className={`w-14 h-14 rounded-2xl bg-${f.color}/10 flex items-center justify-center mb-4 border border-${f.color}/20
                              shadow-[0_8px_24px_hsl(var(--${f.color})/0.2)]`}
                          >
                            <f.icon className={`w-7 h-7 text-${f.color}`} />
                          </motion.div>
                        </Floating3DElement>
                        <CardTitle className={`text-${f.color} text-xl`}>{f.title}</CardTitle>
                        <CardDescription className="text-sm leading-relaxed">{f.desc}</CardDescription>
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
                initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
                whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 100 }}
                style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
                className="neu-card p-12 relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
                {/* Animated depth rings */}
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="absolute rounded-full border border-primary/5"
                    style={{
                      width: 200 + i * 100,
                      height: 200 + i * 100,
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                    }}
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.6, 0.3],
                      rotate: [0, 360],
                    }}
                    transition={{
                      duration: 10 + i * 3,
                      repeat: Infinity,
                      ease: 'linear',
                      delay: i * 1.5,
                    }}
                  />
                ))}
                <div className="relative z-10">
                  <Floating3DElement duration={10} rotateRange={8}>
                    <Brain className="w-16 h-16 mx-auto mb-6 text-primary opacity-80" />
                  </Floating3DElement>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent"
                    style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Ready to Get Started?
                  </h2>
                  <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                    Upload your MRI scan now and receive a comprehensive AI-powered analysis within seconds.
                  </p>
                  <motion.div
                    whileHover={{ scale: 1.05, rotateX: 5 }}
                    whileTap={{ scale: 0.97 }}
                    style={{ perspective: '600px', transformStyle: 'preserve-3d' }}
                    className="inline-block"
                  >
                    <Button variant="neural" size="lg" asChild>
                      <Link to="/upload" className="flex items-center gap-2">
                        <Upload className="w-5 h-5" />
                        <span>Begin Analysis</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </TiltCard>
          </div>
        </section>
      </div>
    </PageTransition>
  );
};
