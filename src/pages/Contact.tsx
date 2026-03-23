import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Mail, Phone, MapPin, Send, User, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';
import { insertContact } from '@/lib/supabaseServices';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await insertContact(formData);
      toast.success("Message sent! We'll respond within 24 hours.");
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
      console.error('Contact submit error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
        <Header />
        <div className="container py-24 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="border-0 shadow-2xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white overflow-hidden">
              <CardHeader className="pb-0">
                <div className="w-32 h-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-12 shadow-2xl backdrop-blur-sm border-4 border-white/30">
                  <Send className="h-16 w-16 text-white drop-shadow-lg" />
                </div>
                <CardTitle className="text-5xl font-black mb-6 drop-shadow-2xl bg-gradient-to-r from-white to-slate-100 bg-clip-text text-transparent">
                  Message Sent Successfully!
                </CardTitle>
                <CardDescription className="text-2xl font-semibold leading-relaxed px-8 text-white/95 drop-shadow-lg max-w-2xl mx-auto">
                  Thank you for reaching out. Our team will review your message and get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-0 pb-12">
                <Button size="lg" className="w-full h-14 text-xl font-bold shadow-2xl hover:shadow-3xl bg-white hover:bg-white/90 text-slate-900 border-2 border-white/50 transition-all duration-300">
                  <a href="/" className="flex items-center gap-3">
                    Return Home
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                      <polyline points="9 22 9 12 15 12 15 22"></polyline>
                    </svg>
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50/50 to-white">
      <Header />
      <div className="container py-20 px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="lg:sticky lg:top-24 space-y-8 lg:max-w-lg">
            <div>
              <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-gray-900 via-slate-800 to-slate-900 bg-clip-text text-transparent mb-6 leading-tight">
                Get In Touch
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
                We're here to help job seekers, employers, and partners. Ask anything.
              </p>
            </div>

            <div className="space-y-4">
              <Card className="hover:shadow-xl transition-all border-primary/20 group">
                <CardContent className="p-8 flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all">
                    <Mail className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1 group-hover:text-primary transition-colors">Email Us</h3>
                    <p className="text-lg font-medium text-foreground/90 hover:text-primary transition-colors cursor-default">hello@jobmatch.com</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all border-primary/20 group">
                <CardContent className="p-8 flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all">
                    <Phone className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1 group-hover:text-primary transition-colors">Phone</h3>
                    <p className="text-lg font-medium text-foreground/90">+91 98765 43210</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="hover:shadow-xl transition-all border-primary/20 group">
                <CardContent className="p-8 flex items-start gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all">
                    <MapPin className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-1 group-hover:text-primary transition-colors">Office</h3>
                    <p className="text-lg font-medium text-foreground/90">Pune, Maharashtra India 411001</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="pt-6 border-t border-border">
              <p className="text-sm text-muted-foreground italic">
                We respond to every inquiry within 24 hours during business days.
              </p>
            </div>
          </div>

          <Card className="shadow-2xl border-0 lg:max-w-2xl">
            <CardHeader>
              <CardTitle className="text-3xl font-bold">Start the conversation</CardTitle>
              <CardDescription className="text-lg leading-relaxed">
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="name" className="text-sm font-semibold mb-2 block">Full Name *</Label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 h-4 w-4 text-muted-foreground -translate-y-1/2" />
                      <Input 
                        id="name"
                        className="h-14 pl-12 pr-4"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter your name"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-sm font-semibold mb-2 block">Email Address *</Label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 h-4 w-4 text-muted-foreground -translate-y-1/2" />
                      <Input 
                        id="email"
                        type="email"
                        className="h-14 pl-12 pr-4"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="subject" className="text-sm font-semibold mb-2 block">Subject *</Label>
                  <div className="relative">
                    <MessageCircle className="absolute left-4 top-1/2 h-4 w-4 text-muted-foreground -translate-y-1/2" />
                    <Input 
                      id="subject"
                      className="h-14 pl-12 pr-4"
                      value={formData.subject}
                      onChange={(e) => handleInputChange('subject', e.target.value)}
                      placeholder="Job opportunity, partnership, support, general..."
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-sm font-semibold mb-2 block">Your Message *</Label>
                  <Textarea 
                    id="message"
                    className="min-h-[140px] resize-none pl-12 pr-6 pt-5"
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    placeholder="Tell us more about what you need help with..."
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full h-16 text-xl font-semibold gap-3 shadow-2xl hover:shadow-3xl hover:scale-[1.02] bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 transition-all" 
                  disabled={isLoading}
                >
                  <Send className={`h-6 w-6 ${isLoading ? 'animate-spin' : ''}`} />
                  {isLoading ? 'Sending Your Message...' : 'Send Message'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

