import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Star } from 'lucide-react';
import { useState, useEffect } from 'react';

const testimonials = [
  {
    quote: "SmartAuto-Ops transformed our entire infrastructure. Their AI solutions reduced our operational costs by 40% while improving reliability.",
    author: "Sarah Chen",
    role: "CTO, GlobalTech Industries",
    company: "Fortune 500",
    initials: "SC",
  },
  {
    quote: "The CloudOps Suite gave us unprecedented visibility across our multi-cloud environment. Game-changing technology.",
    author: "Michael Rodriguez",
    role: "VP of Engineering, DataFlow Corp",
    company: "Series C Startup",
    initials: "MR",
  },
  {
    quote: "Implementation was seamless, and the ROI was evident within the first quarter. Their team is exceptional.",
    author: "Emily Watson",
    role: "Chief Innovation Officer, MedTech Solutions",
    company: "Healthcare Leader",
    initials: "EW",
  },
  {
    quote: "SmartBots Platform automated 70% of our customer service operations while maintaining higher satisfaction scores.",
    author: "David Kim",
    role: "Head of Operations, FinServe Global",
    company: "Financial Services",
    initials: "DK",
  },
];

export function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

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
          <span className="text-accent mb-4 block">Testimonials</span>
          <h2 className="text-4xl md:text-5xl mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See what our clients say about transforming their operations
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <div className="overflow-hidden">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 100 }}
                animate={{
                  opacity: index === currentIndex ? 1 : 0,
                  x: index === currentIndex ? 0 : 100,
                  display: index === currentIndex ? 'block' : 'none',
                }}
                transition={{ duration: 0.5 }}
              >
                <Card className="border-border/50">
                  <CardContent className="p-8 md:p-12">
                    <div className="flex gap-1 mb-6">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                      ))}
                    </div>
                    
                    <blockquote className="text-xl md:text-2xl mb-8 leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>

                    <div className="flex items-center gap-4">
                      <Avatar className="w-14 h-14 border-2 border-accent">
                        <AvatarFallback className="bg-accent/20 text-accent">
                          {testimonial.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="text-lg">{testimonial.author}</div>
                        <div className="text-muted-foreground">{testimonial.role}</div>
                        <div className="text-sm text-accent">{testimonial.company}</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Navigation Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'w-8 bg-accent'
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}