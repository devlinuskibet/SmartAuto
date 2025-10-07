import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { RefreshCw, Mail, Briefcase, Users, TrendingUp } from 'lucide-react';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { toast } from 'sonner@2.0.3';

interface Contact {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  solution: string;
  message: string;
  submittedAt: string;
}

interface Application {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  portfolio: string;
  coverLetter: string;
  appliedAt: string;
  status: string;
}

interface Subscriber {
  email: string;
  subscribedAt: string;
  active: boolean;
}

export function AdminDashboard() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [subscribers, setSubscribers] = useState<Subscriber[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Fetch contacts
      const contactsRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-dfa5b937/admin/contacts`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );
      if (contactsRes.ok) {
        const data = await contactsRes.json();
        setContacts(data.contacts || []);
      }

      // Fetch applications
      const appsRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-dfa5b937/admin/applications`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );
      if (appsRes.ok) {
        const data = await appsRes.json();
        setApplications(data.applications || []);
      }

      // Fetch subscribers
      const subsRes = await fetch(
        `https://${projectId}.supabase.co/functions/v1/make-server-dfa5b937/admin/subscribers`,
        {
          headers: {
            'Authorization': `Bearer ${publicAnonKey}`,
          },
        }
      );
      if (subsRes.ok) {
        const data = await subsRes.json();
        setSubscribers(data.subscribers || []);
      }

      toast.success('Data refreshed successfully');
    } catch (error) {
      console.error('Error fetching admin data:', error);
      toast.error('Failed to fetch data');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">
            Manage contact submissions, job applications, and newsletter subscribers
          </p>
        </div>
        <Button
          onClick={fetchData}
          disabled={isLoading}
          className="bg-accent hover:bg-accent/90 text-accent-foreground"
        >
          <RefreshCw className={`w-4 h-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Contact Submissions</p>
                <p className="text-3xl">{contacts.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Mail className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Job Applications</p>
                <p className="text-3xl">{applications.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Newsletter Subscribers</p>
                <p className="text-3xl">{subscribers.length}</p>
              </div>
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Data */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed View</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="contacts">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="contacts">Contacts ({contacts.length})</TabsTrigger>
              <TabsTrigger value="applications">Applications ({applications.length})</TabsTrigger>
              <TabsTrigger value="subscribers">Subscribers ({subscribers.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="contacts" className="space-y-4 mt-6">
              {contacts.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No contact submissions yet</p>
              ) : (
                contacts.map((contact, index) => (
                  <Card key={index} className="border-border/50">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg">
                            {contact.firstName} {contact.lastName}
                          </h4>
                          <p className="text-sm text-muted-foreground">{contact.company}</p>
                        </div>
                        <Badge className="bg-accent/10 text-accent border-accent/50">
                          {contact.solution}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p>
                          <span className="text-muted-foreground">Email:</span> {contact.email}
                        </p>
                        {contact.message && (
                          <p>
                            <span className="text-muted-foreground">Message:</span> {contact.message}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          Submitted: {new Date(contact.submittedAt).toLocaleString()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="applications" className="space-y-4 mt-6">
              {applications.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No job applications yet</p>
              ) : (
                applications.map((app, index) => (
                  <Card key={index} className="border-border/50">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="text-lg">
                            {app.firstName} {app.lastName}
                          </h4>
                          <p className="text-sm text-muted-foreground">{app.position}</p>
                        </div>
                        <Badge 
                          className={
                            app.status === 'pending' 
                              ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/50'
                              : 'bg-green-500/10 text-green-500 border-green-500/50'
                          }
                        >
                          {app.status}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <p>
                          <span className="text-muted-foreground">Email:</span> {app.email}
                        </p>
                        {app.phone && (
                          <p>
                            <span className="text-muted-foreground">Phone:</span> {app.phone}
                          </p>
                        )}
                        {app.portfolio && (
                          <p>
                            <span className="text-muted-foreground">Portfolio:</span>{' '}
                            <a
                              href={app.portfolio}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-accent hover:underline"
                            >
                              {app.portfolio}
                            </a>
                          </p>
                        )}
                        {app.coverLetter && (
                          <p>
                            <span className="text-muted-foreground">Cover Letter:</span> {app.coverLetter}
                          </p>
                        )}
                        <p className="text-xs text-muted-foreground">
                          Applied: {new Date(app.appliedAt).toLocaleString()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            <TabsContent value="subscribers" className="space-y-4 mt-6">
              {subscribers.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No newsletter subscribers yet</p>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {subscribers.map((sub, index) => (
                    <Card key={index} className="border-border/50">
                      <CardContent className="p-4">
                        <p className="mb-2">{sub.email}</p>
                        <p className="text-xs text-muted-foreground">
                          Subscribed: {new Date(sub.subscribedAt).toLocaleDateString()}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
