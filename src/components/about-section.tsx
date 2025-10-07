import { motion } from 'motion/react';
import { Target, Eye, Award, Users } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const timeline = [
  { year: '2015', event: 'Founded in Nairobi, Kenya with a vision to revolutionize automation' },
  { year: '2017', event: 'Launched first AI-powered automation platform for enterprises' },
  { year: '2019', event: 'Expanded to 50+ countries with 100+ enterprise clients' },
  { year: '2021', event: 'Introduced SmartBots Platform, serving Fortune 500 companies' },
  { year: '2023', event: 'Reached 500+ clients and $500M ARR milestone' },
  { year: '2025', event: 'Leading global automation provider with 2000+ team members' },
];

const values = [
  {
    icon: Target,
    title: 'Mission',
    description: 'To empower businesses worldwide with intelligent automation that drives efficiency, innovation, and sustainable growth.',
  },
  {
    icon: Eye,
    title: 'Vision',
    description: 'A future where every organization leverages AI-driven automation to unlock their full potential and transform industries.',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'We maintain the highest standards in technology development, security, and customer service.',
  },
  {
    icon: Users,
    title: 'Collaboration',
    description: 'Building lasting partnerships with clients, fostering innovation through shared success.',
  },
];

export function AboutSection() {
  return (
    <section id="about" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent mb-4 block">About Us</span>
          <h2 className="text-4xl md:text-5xl mb-6">
            Leading the Automation Revolution
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A global leader in intelligent automation, transforming industries through AI-driven systems and next-generation operational intelligence
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-24"
        >
          <h3 className="text-3xl text-center mb-12">Our Journey</h3>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-accent/30 transform md:-translate-x-1/2" />
              
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-center mb-12 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`w-full md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                    <div className="text-2xl text-accent mb-2">{item.year}</div>
                    <p className="text-lg">{item.event}</p>
                  </div>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-accent rounded-full border-4 border-background transform md:-translate-x-1/2 z-10" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Mission, Vision, Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-border/50 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/10">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <value.icon className="w-6 h-6 text-accent" />
                  </div>
                  <h4 className="text-xl mb-3">{value.title}</h4>
                  <p className="text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}