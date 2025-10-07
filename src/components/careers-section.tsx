import { motion } from 'motion/react';
import { MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useState } from 'react';

const openRoles = [
  {
    title: 'Senior AI Engineer',
    department: 'Engineering',
    location: 'Nairobi / Remote',
    type: 'Full-time',
  },
  {
    title: 'Cloud Solutions Architect',
    department: 'Engineering',
    location: 'London / Hybrid',
    type: 'Full-time',
  },
  {
    title: 'Product Manager - Automation',
    department: 'Product',
    location: 'San Francisco / Hybrid',
    type: 'Full-time',
  },
  {
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'UX Designer',
    department: 'Design',
    location: 'Berlin / Remote',
    type: 'Full-time',
  },
  {
    title: 'Data Scientist',
    department: 'Research',
    location: 'Nairobi / Remote',
    type: 'Full-time',
  },
];

const perks = [
  'Competitive salary & equity',
  'Comprehensive health coverage',
  'Flexible remote work',
  'Learning & development budget',
  'Unlimited PTO',
  'Latest tech equipment',
];

export function CareersSection() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<typeof openRoles[0] | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleApplyClick = (role: typeof openRoles[0]) => {
    setSelectedRole(role);
    setIsDialogOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      portfolio: formData.get('portfolio') as string,
      coverLetter: formData.get('coverLetter') as string,
      position: `${selectedRole?.title} - ${selectedRole?.department}`,
    };

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-dfa5b937/apply`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit application');
      }

      toast.success(result.message || 'Application submitted successfully!');
      setIsDialogOpen(false);
      e.currentTarget.reset();
    } catch (error) {
      console.error('Job application submission error:', error);
      toast.error('Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="careers" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent mb-4 block">Careers</span>
          <h2 className="text-4xl md:text-5xl mb-6">
            Join Our World-Class Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Build the future of automation with talented engineers from around the globe
          </p>
        </motion.div>

        {/* Life at SmartAuto-Ops */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <Card className="border-border/50 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="relative h-64 md:h-auto">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1630283017802-785b7aff9aac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU5NzQzODU3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Office"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardContent className="p-8 md:p-12 flex flex-col justify-center">
                <h3 className="text-3xl mb-6">Life at SmartAuto-Ops</h3>
                <p className="text-muted-foreground mb-6">
                  Work alongside brilliant minds solving complex problems. Our culture emphasizes innovation, collaboration, and work-life balance. We invest in our people with continuous learning opportunities and the latest technology.
                </p>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {perks.map((perk, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span className="text-sm">{perk}</span>
                    </div>
                  ))}
                </div>
                <Button className="bg-accent hover:bg-accent/90 text-accent-foreground self-start">
                  Watch Our Story
                </Button>
              </CardContent>
            </div>
          </Card>
        </motion.div>

        {/* Open Positions */}
        <div>
          <h3 className="text-3xl mb-8">Open Positions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {openRoles.map((role, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.05 }}
              >
                <Card className="border-border/50 hover:border-accent/50 transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="text-xl mb-2">{role.title}</h4>
                        <Badge variant="outline" className="border-accent/50 text-accent">
                          {role.department}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{role.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{role.type}</span>
                      </div>
                    </div>

                    <Button 
                      variant="ghost" 
                      className="w-full justify-between group-hover:bg-accent/10 group/btn"
                      onClick={() => handleApplyClick(role)}
                    >
                      Apply Now
                      <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Application Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Apply for {selectedRole?.title}</DialogTitle>
              <DialogDescription>
                {selectedRole?.department} • {selectedRole?.location} • {selectedRole?.type}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name *</Label>
                  <Input id="firstName" name="firstName" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name *</Label>
                  <Input id="lastName" name="lastName" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input id="email" name="email" type="email" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" name="phone" type="tel" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="portfolio">Portfolio/LinkedIn URL</Label>
                <Input id="portfolio" name="portfolio" type="url" placeholder="https://" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="coverLetter">Cover Letter</Label>
                <Textarea 
                  id="coverLetter" 
                  name="coverLetter"
                  rows={6}
                  placeholder="Tell us why you're a great fit for this role..."
                />
              </div>

              <div className="flex gap-3 justify-end">
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setIsDialogOpen(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button 
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}