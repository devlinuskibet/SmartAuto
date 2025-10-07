import { Infinity, Linkedin, Twitter, Github, Youtube, Mail } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { useState } from 'react';

export function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast.error('Please enter your email address');
      return;
    }

    setIsSubscribing(true);

    try {
      const response = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-dfa5b937/newsletter`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${publicAnonKey}`,
          },
          body: JSON.stringify({ email }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to subscribe');
      }

      toast.success(result.message || 'Successfully subscribed to our newsletter!');
      setEmail('');
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      toast.error('Failed to subscribe. Please try again.');
    } finally {
      setIsSubscribing(false);
    }
  };

  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <Infinity className="w-8 h-8 text-accent" strokeWidth={2.5} />
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl" />
              </div>
              <span className="text-xl tracking-tight">
                <span className="font-bold">SmartAuto</span>
                <span className="text-accent">-Ops</span>
              </span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-sm">
              Empowering businesses worldwide with intelligent automation and next-generation AI solutions.
            </p>
            
            {/* Newsletter */}
            <div>
              <h4 className="mb-3">Subscribe to our newsletter</h4>
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <Input 
                  type="email" 
                  placeholder="Enter your email"
                  className="flex-1"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubscribing}
                />
                <Button 
                  type="submit"
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={isSubscribing}
                >
                  <Mail className="w-4 h-4" />
                </Button>
              </form>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="mb-4">Solutions</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <button onClick={() => scrollToSection('solutions')} className="hover:text-accent transition-colors">
                  AI & Machine Learning
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('solutions')} className="hover:text-accent transition-colors">
                  Cloud Automation
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('solutions')} className="hover:text-accent transition-colors">
                  Smart DevOps
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('solutions')} className="hover:text-accent transition-colors">
                  Predictive Analytics
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('solutions')} className="hover:text-accent transition-colors">
                  IoT Management
                </button>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="mb-4">Company</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-accent transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('research')} className="hover:text-accent transition-colors">
                  Research
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('careers')} className="hover:text-accent transition-colors">
                  Careers
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('blog')} className="hover:text-accent transition-colors">
                  Blog
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-accent transition-colors">
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="mb-4">Resources</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Documentation
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  API Reference
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Support
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Status
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition-colors">
                  Community
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-sm text-muted-foreground">
            © 2025 SmartAuto-Ops. All rights reserved.
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-border hover:border-accent hover:bg-accent/10 flex items-center justify-center transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-border hover:border-accent hover:bg-accent/10 flex items-center justify-center transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-border hover:border-accent hover:bg-accent/10 flex items-center justify-center transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full border border-border hover:border-accent hover:bg-accent/10 flex items-center justify-center transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>

          {/* Legal Links */}
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-accent transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}