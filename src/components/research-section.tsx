import { motion } from 'motion/react';
import { Microscope, Code, Award, Calendar, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const research = [
  {
    title: 'Advanced Neural Architecture Search',
    description: 'Developing next-generation AutoML systems that optimize model architectures for specific use cases.',
    status: 'Active Research',
    team: '15 researchers',
  },
  {
    title: 'Quantum-Ready Encryption',
    description: 'Building post-quantum cryptographic systems to secure enterprise data for the quantum era.',
    status: 'Beta Testing',
    team: '8 researchers',
  },
  {
    title: 'Edge AI Optimization',
    description: 'Creating lightweight AI models that run efficiently on edge devices with minimal latency.',
    status: 'Patent Pending',
    team: '12 researchers',
  },
];

const publications = [
  {
    title: 'Scalable Distributed Training for Large Language Models',
    conference: 'NeurIPS 2024',
    date: 'Dec 2024',
  },
  {
    title: 'Efficient Multi-Cloud Resource Allocation Using Reinforcement Learning',
    conference: 'ICML 2024',
    date: 'Jul 2024',
  },
  {
    title: 'Real-time Anomaly Detection in IoT Networks',
    conference: 'IEEE IoT Journal',
    date: 'Mar 2024',
  },
];

const opensource = [
  {
    name: 'AutoOps',
    description: 'Open-source framework for automated infrastructure management',
    stars: '12.5k',
  },
  {
    name: 'SmartScale',
    description: 'Intelligent auto-scaling library for Kubernetes clusters',
    stars: '8.2k',
  },
  {
    name: 'MLFlow Pro',
    description: 'Enhanced ML experiment tracking and model registry',
    stars: '15.3k',
  },
];

export function ResearchSection() {
  return (
    <section id="research" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent mb-4 block">Research & Innovation</span>
          <h2 className="text-4xl md:text-5xl mb-6">
            Pioneering Tomorrow's Technology
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our R&D labs push the boundaries of AI, automation, and distributed systems
          </p>
        </motion.div>

        {/* Active Research */}
        <div className="mb-16">
          <h3 className="text-3xl mb-8 flex items-center gap-3">
            <Microscope className="w-8 h-8 text-accent" />
            Active Research Projects
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {research.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 hover:border-accent/50 transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <Badge variant="outline" className="border-accent text-accent">
                        {project.status}
                      </Badge>
                      <span className="text-sm text-muted-foreground">{project.team}</span>
                    </div>
                    <CardTitle className="text-xl">{project.title}</CardTitle>
                    <CardDescription>{project.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Publications */}
        <div className="mb-16">
          <h3 className="text-3xl mb-8 flex items-center gap-3">
            <Award className="w-8 h-8 text-accent" />
            Recent Publications
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {publications.map((paper, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 hover:border-accent/50 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-2 mb-3">
                      <Calendar className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                      <div>
                        <div className="text-sm text-accent mb-1">{paper.conference}</div>
                        <div className="text-sm text-muted-foreground">{paper.date}</div>
                      </div>
                    </div>
                    <h4 className="text-lg mb-3">{paper.title}</h4>
                    <Button variant="ghost" size="sm" className="group-hover:bg-accent/10 group/btn">
                      Read Paper
                      <ExternalLink className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Open Source */}
        <div>
          <h3 className="text-3xl mb-8 flex items-center gap-3">
            <Code className="w-8 h-8 text-accent" />
            Open Source Contributions
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {opensource.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full border-border/50 hover:border-accent/50 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="text-xl">{project.name}</h4>
                      <div className="flex items-center gap-1 text-accent">
                        <span>⭐</span>
                        <span className="text-sm">{project.stars}</span>
                      </div>
                    </div>
                    <p className="text-muted-foreground mb-4">{project.description}</p>
                    <Button variant="outline" size="sm" className="w-full group-hover:border-accent group-hover:bg-accent/10">
                      View on GitHub
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}