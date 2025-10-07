import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from './ui/dialog';
import { AdminDashboard } from './admin-dashboard';
import { Shield, Database, HelpCircle } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { seedBlogPosts } from '../utils/seed-blog';
import { Card, CardContent } from './ui/card';

export function AdminAccess() {
  const [showAdmin, setShowAdmin] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);

  const handleSeedBlog = async () => {
    setIsSeeding(true);
    try {
      const results = await seedBlogPosts();
      const successCount = results.filter(r => r.success).length;
      toast.success(`Successfully seeded ${successCount} blog posts`);
      console.log('Seed results:', results);
    } catch (error) {
      console.error('Error seeding blog:', error);
      toast.error('Failed to seed blog posts');
    } finally {
      setIsSeeding(false);
    }
  };

  return (
    <>
      {/* Admin Access Buttons - Fixed position in bottom right */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <Button
          onClick={() => setShowHelp(true)}
          variant="outline"
          className="shadow-lg border-accent/50 hover:bg-accent/10"
          size="lg"
        >
          <HelpCircle className="w-5 h-5 mr-2" />
          Backend Info
        </Button>

        <Button
          onClick={() => setShowAdmin(true)}
          className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg"
          size="lg"
        >
          <Shield className="w-5 h-5 mr-2" />
          Admin Dashboard
        </Button>
        
        <Button
          onClick={handleSeedBlog}
          disabled={isSeeding}
          variant="outline"
          className="shadow-lg border-accent/50 hover:bg-accent/10"
          size="lg"
        >
          <Database className={`w-5 h-5 mr-2 ${isSeeding ? 'animate-pulse' : ''}`} />
          {isSeeding ? 'Seeding...' : 'Seed Blog Posts'}
        </Button>
      </div>

      {/* Admin Dashboard Dialog */}
      <Dialog open={showAdmin} onOpenChange={setShowAdmin}>
        <DialogContent className="max-w-7xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="sr-only">Admin Dashboard</DialogTitle>
          </DialogHeader>
          <AdminDashboard />
        </DialogContent>
      </Dialog>

      {/* Backend Info Dialog */}
      <Dialog open={showHelp} onOpenChange={setShowHelp}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Backend Features Guide</DialogTitle>
            <DialogDescription>
              Learn about the integrated backend functionality
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 mt-4">
            <Card className="border-accent/50">
              <CardContent className="p-6">
                <h3 className="text-xl mb-4 flex items-center gap-2">
                  <Database className="w-5 h-5 text-accent" />
                  Connected Features
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                    <div>
                      <p className="font-medium">Contact Form</p>
                      <p className="text-sm text-muted-foreground">
                        Submit demo requests - data saved to database
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                    <div>
                      <p className="font-medium">Job Applications</p>
                      <p className="text-sm text-muted-foreground">
                        Apply to positions - full application data stored
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                    <div>
                      <p className="font-medium">Newsletter Subscriptions</p>
                      <p className="text-sm text-muted-foreground">
                        Subscribe in footer - email addresses collected
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2" />
                    <div>
                      <p className="font-medium">Dynamic Blog Posts</p>
                      <p className="text-sm text-muted-foreground">
                        Blog content loaded from database
                      </p>
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-accent/50">
              <CardContent className="p-6">
                <h3 className="text-xl mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-accent" />
                  Quick Start Guide
                </h3>
                <ol className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 text-accent text-sm flex-shrink-0">
                      1
                    </span>
                    <div>
                      <p className="font-medium">Seed the Blog</p>
                      <p className="text-sm text-muted-foreground">
                        Click "Seed Blog Posts" to populate initial blog content
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 text-accent text-sm flex-shrink-0">
                      2
                    </span>
                    <div>
                      <p className="font-medium">Test the Forms</p>
                      <p className="text-sm text-muted-foreground">
                        Try submitting the contact form, job applications, and newsletter signup
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex items-center justify-center w-6 h-6 rounded-full bg-accent/10 text-accent text-sm flex-shrink-0">
                      3
                    </span>
                    <div>
                      <p className="font-medium">View Admin Dashboard</p>
                      <p className="text-sm text-muted-foreground">
                        Click "Admin Dashboard" to see all submissions in an organized view
                      </p>
                    </div>
                  </li>
                </ol>
              </CardContent>
            </Card>

            <Card className="border-yellow-500/50 bg-yellow-500/5">
              <CardContent className="p-6">
                <h3 className="text-xl mb-2 flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-yellow-500" />
                  Important Note
                </h3>
                <p className="text-sm text-muted-foreground">
                  This backend integration is designed for <strong>prototyping and demos</strong>, not for collecting PII or securing sensitive data in production environments. For production use, implement proper authentication, authorization, data validation, and security measures.
                </p>
              </CardContent>
            </Card>

            <div className="flex justify-end gap-3">
              <Button
                onClick={() => {
                  setShowHelp(false);
                  setShowAdmin(true);
                }}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Open Admin Dashboard
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
