import { Link } from 'react-router-dom';
import { Briefcase, Twitter, Linkedin, Github, Building2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-16 bg-card border-t border-border">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-hero-gradient">
                <Briefcase className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-gradient">JobMatch</span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4">
              AI-powered job matching platform.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors h-8 w-8 flex items-center justify-center">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors h-8 w-8 flex items-center justify-center">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors h-8 w-8 flex items-center justify-center">
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/company" className="text-sm text-muted-foreground hover:text-primary block">Company</Link></li>
              <li><Link to="/about" className="text-sm text-muted-foreground hover:text-primary block">About Us</Link></li>
              <li><Link to="/careers" className="text-sm text-muted-foreground hover:text-primary block">Careers</Link></li>
            </ul>
          </div>

          {/* Job Seekers */}
          <div>
            <h4 className="font-semibold mb-4">For Job Seekers</h4>
            <ul className="space-y-3">
              <li><Link to="/jobs" className="text-sm text-muted-foreground hover:text-primary block">Browse Jobs</Link></li>
              <li><Link to="/seeker/profile" className="text-sm text-muted-foreground hover:text-primary block">Create Profile</Link></li>
              <li><Link to="/register" className="text-sm text-muted-foreground hover:text-primary block">Job Alerts</Link></li>
              <li><Link to="/about" className="text-sm text-muted-foreground hover:text-primary block">Career Resources</Link></li>
            </ul>
          </div>

          {/* Employers */}
          <div>
            <h4 className="font-semibold mb-4">For Employers</h4>
            <ul className="space-y-3">
              <li><Link to="/employer/dashboard" className="text-sm text-muted-foreground hover:text-primary block">Post a Job</Link></li>

              <li><Link to="/employer/profile" className="text-sm text-muted-foreground hover:text-primary block">Employer Profile</Link></li>
              <li><Link to="/legal" className="text-sm text-muted-foreground hover:text-primary block">Enterprise</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-3">
              <li><Link to="/privacy" className="text-sm text-muted-foreground hover:text-primary block">Privacy Policy</Link></li>
              <li><Link to="/terms" className="text-sm text-muted-foreground hover:text-primary block">Terms of Service</Link></li>
              <li><Link to="/cookie-policy" className="text-sm text-muted-foreground hover:text-primary block">Cookie Policy</Link></li>

            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© 2026 JobMatch. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

