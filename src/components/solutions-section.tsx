import { motion } from 'motion/react';
import { Brain, Cloud, Bot, BarChart3, Network, Zap, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

const solutions = [
  {
    icon: Brain,
    title: 'AI & Machine Learning Solutions',
    description: 'Enterprise-grade ML platforms with AutoML, model registry, and real-time inference at scale.',
    features: ['AutoML Pipeline', 'Model Versioning', 'Real-time Inference', 'A/B Testing'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Cloud,
    title: 'Cloud Automation Platform',
    description: 'Unified multi-cloud management with intelligent workload optimization and cost control.',
    features: ['Multi-Cloud Support', 'Auto-Scaling', 'Cost Optimization', 'Security Compliance'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: Bot,
    title: 'Smart DevOps Tools',
    description: 'CI/CD pipelines with intelligent testing, deployment automation, and rollback capabilities.',
    features: ['Pipeline Automation', 'Smart Testing', 'Blue-Green Deploy', 'Monitoring'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: BarChart3,
    title: 'Predictive Analytics Systems',
    description: 'Advanced analytics powered by AI to forecast trends and optimize business decisions.',
    features: ['Trend Forecasting', 'Anomaly Detection', 'Custom Dashboards', 'Real-time Alerts'],
    color: 'from-orange-500 to-red-500',
  },
  {
    icon: Network,
    title: 'IoT Device Management',
    description: 'Scalable IoT platform for device provisioning, monitoring, and edge computing.',
    features: ['Device Provisioning', 'Edge Computing', 'OTA Updates', 'Fleet Management'],
    color: 'from-indigo-500 to-purple-500',
  },
  {
    icon: Zap,
    title: 'SmartBots Platform',
    description: 'Conversational AI and RPA bots that automate repetitive tasks and customer interactions.',
    features: ['NLP Processing', 'Multi-channel', 'Workflow Automation', 'Analytics'],
    color: 'from-yellow-500 to-orange-500',
  },
];

export function SolutionsSection() {
  return (
    <section id="solutions" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent mb-4 block">Solutions</span>
          <h2 className="text-4xl md:text-5xl mb-6">
            Comprehensive Technology Stack
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Enterprise-grade solutions built for scale, security, and performance
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10 group">
                <CardHeader>
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${solution.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <solution.icon className="w-7 h-7 text-white" />
                  </div>
                  <CardTitle className="text-2xl mb-2">{solution.title}</CardTitle>
                  <CardDescription className="text-base">
                    {solution.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    {solution.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-between group/btn hover:bg-accent/10"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}