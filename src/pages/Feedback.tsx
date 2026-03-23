import { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Star, Send, User, Mail, MessageCircle, ThumbsUp, ThumbsDown, Zap, Shield } from 'lucide-react';
import { toast } from 'sonner';
import { insertFeedback } from '@/lib/supabaseServices';
import { Link } from 'react-router-dom';

export default function Feedback() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    rating: 5,
    pageType: 'general',
    comments: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const pageTypes = [
    { value: 'general', label: 'General Feedback' },
    { value: 'jobs', label: 'Job Search' },
    { value: 'profile', label: 'Profile' },
    { value: 'employer', label: 'Employer Tools' },
    { value: 'performance', label: 'Performance' },
    { value: 'ui_ux', label: 'Design/UI' },
  ];

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await insertFeedback(formData);
      toast.success('Thank you! Your feedback helps us improve JobMatch.');
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        rating: 5,
        pageType: 'general',
        comments: '',
      });
    } catch (error) {
      toast.error('Failed to send feedback. Please try again.');
      console.error('Feedback error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background to-muted/50">
        <Header />
        <div className="container py-24 max-w-2xl">
          <Card className="border-0 shadow-2xl bg-gradient-to-br from-primary to-secondary text-primary-foreground">
            <CardHeader className="text-center">
              <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                <ThumbsUp className="h-12 w-12" />
              </div>
              <CardTitle className="text-4xl font-bold mb-4">Thank You!</CardTitle>
              <CardDescription className="text-xl">
                Your feedback has been received. We&apos;ll use it to make JobMatch even better!
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center pt-0">
              <Button variant="secondary" size="lg" className="text-lg">
                <a href="/">Back to Home</a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      <Header />
      <div className="container py-20 max-w-2xl">
        <Card className="border-0 shadow-2xl">
          <CardHeader className="text-center pb-2">
            <div className="mb-6">
              {[5,4,3,2,1].map((star) => (
                <Star
                  key={star}
                  className={`h-8 w-8 mx-1 inline ${formData.rating >= star ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground'}`}
                />
              ))}
            </div>
            <CardTitle className="text-3xl font-bold mb-2">Help us improve</CardTitle>
            <CardDescription className="text-lg">
              Your feedback shapes JobMatch's future. Takes 30 seconds.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div className="grid grid-cols-1">
                <Label htmlFor="name" className="text-sm font-medium">
                  Name (optional)
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="name"
                    className="pl-10"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="John Doe"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="grid grid-cols-1">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email (optional)
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="email"
                    type="email"
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              {/* Rating & Page Type */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Rating</Label>
                  <div className="flex gap-1">
                    {[5,4,3,2,1].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className={`p-3 rounded-xl transition-all duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-primary ring-offset-2 ${
                          formData.rating >= star 
                            ? 'bg-gradient-to-br from-yellow-400 to-orange-400 shadow-lg text-white font-bold' 
                            : 'bg-muted hover:bg-muted/80 text-muted-foreground'
                        }`}
                        onClick={() => handleInputChange('rating', star)}
                      >
                        {star}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-2 block">About what?</Label>
                  <RadioGroup 
                    value={formData.pageType}
                    onValueChange={(value) => handleInputChange('pageType', value)}
                    className="grid grid-cols-2 gap-2"
                  >
                    {[
                      { value: 'general', label: 'General Feedback' },
                      { value: 'jobs', label: 'Job Search' },
                      { value: 'employer', label: 'Employer Tools' },
                      { value: 'performance', label: 'Performance' },
                    ].map((type) => (
                      <div key={type.value} className="flex items-center space-x-2 border rounded-xl p-3 hover:border-primary/50 transition-colors">
                        <RadioGroupItem value={type.value} id={type.value} />
                        <Label htmlFor={type.value} className="cursor-pointer text-sm font-medium leading-none">
                          {type.label}
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              </div>

              {/* Comments */}
              <div>
                <Label htmlFor="comments" className="text-sm font-medium">
                  What can we improve?
                </Label>
                <Textarea 
                  id="comments"
                  value={formData.comments}
                  onChange={(e) => handleInputChange('comments', e.target.value)}
                  rows={6}
                  className="min-h-[120px] resize-none"
                  required
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Your feedback is anonymous and helps us prioritize features.
                </p>
              </div>

              <Button type="submit" className="w-full h-14 text-lg gap-3 shadow-xl hover:shadow-2xl" disabled={isLoading}>
                <Send className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} />
                {isLoading ? 'Sending...' : 'Send Feedback'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

