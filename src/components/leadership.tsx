import { motion } from 'framer-motion';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Linkedin, Twitter } from 'lucide-react';

const leaders = [
  {
    name: 'Linus Kibet',
    role: 'Chief Executive Officer',
    initials: 'LK',
    bio: 'Former VP at Microsoft Azure, PhD in Distributed Systems from MIT',
  },
  {
    name: 'James Patterson',
    role: 'Chief Technology Officer',
    initials: 'JP',
    bio: '20+ years in AI/ML, ex-Google Brain research lead',
  },
  {
    name: 'Priya Sharma',
    role: 'Chief Product Officer',
    initials: 'PS',
    bio: 'Built enterprise platforms at Salesforce and Oracle',
  },
  {
    name: 'Marcus Johnson',
    role: 'Chief Operations Officer',
    initials: 'MJ',
    bio: 'Scaled operations at Amazon Web Services and IBM Cloud',
  },
];

export function Leadership() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent mb-4 block">Leadership</span>
          <h2 className="text-4xl md:text-5xl mb-6">
            Meet Our Executive Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Visionary leaders with decades of experience in enterprise technology
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {leaders.map((leader, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full border-border/50 hover:border-accent/50 transition-all duration-300 group overflow-hidden">
                <CardContent className="p-6 text-center">
                  <div className="relative inline-block mb-4">
                    <Avatar className="w-24 h-24 border-2 border-accent group-hover:scale-110 transition-transform">
                      <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-2xl">
                        {leader.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="absolute inset-0 rounded-full bg-accent/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  
                  <h4 className="text-xl mb-1">{leader.name}</h4>
                  <div className="text-accent mb-3">{leader.role}</div>
                  <p className="text-sm text-muted-foreground mb-4">{leader.bio}</p>
                  
                  <div className="flex justify-center gap-3">
                    <button className="w-8 h-8 rounded-full border border-border hover:border-accent hover:bg-accent/10 flex items-center justify-center transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </button>
                    <button className="w-8 h-8 rounded-full border border-border hover:border-accent hover:bg-accent/10 flex items-center justify-center transition-colors">
                      <Twitter className="w-4 h-4" />
                    </button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}