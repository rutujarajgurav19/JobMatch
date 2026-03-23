import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useJobPortal } from '@/context/JobPortalContext';
import { Briefcase, User, LogOut, Menu, X, Building2 } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const { currentUser, isAuthenticated, logout } = useJobPortal();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (!currentUser) return '/';
    switch (currentUser.role) {
      case 'job_seeker': return '/seeker/dashboard';
      case 'employer': return '/employer/dashboard';
      case 'admin': return '/admin/dashboard';
      default: return '/';
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full glass-strong border-b border-border">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-display font-bold text-xl">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-hero-gradient">
            <Briefcase className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="text-gradient">JobMatch</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link to="/jobs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Browse Jobs
          </Link>
          <Link to="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            About
          </Link>
          <Link to="/careers" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Careers
          </Link>
          <Link to="/feedback" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Feedback
          </Link>
          <Link to="/contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
            Contact
          </Link>
          {isAuthenticated ? (
              <>
              <Link to={getDashboardLink()} className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </Link>
              {currentUser?.role === 'job_seeker' && (
                <Link to="/seeker/profile" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                  Profile
                </Link>
              )}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-sm">
                  <User className="h-4 w-4" />
                  <span className="font-medium">{currentUser?.name}</span>
                  <span className="text-muted-foreground capitalize">({currentUser?.role.replace('_', ' ')})</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            </>

          ) : (
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">Sign In</Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/register">Get Started</Link>
              </Button>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={`md:hidden absolute top-16 left-0 right-0 bg-card border-b border-border overflow-hidden transition-all duration-300 ease-in-out ${
        mobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      }`}>
        <div className="p-4">
          <nav className="flex flex-col gap-2">
            <Link
              to="/company"
              className="flex items-center gap-3 text-sm font-medium p-3 hover:bg-muted rounded-lg transition-all duration-200 hover:translate-x-1"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-primary" />
              </div>
              <span>Company</span>
            </Link>
            <Link
              to="/jobs"
              className="flex items-center gap-3 text-sm font-medium p-3 hover:bg-muted rounded-lg transition-all duration-200 hover:translate-x-1"
              onClick={() => setMobileMenuOpen(false)}
            >
              <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                <Briefcase className="h-4 w-4 text-primary" />
              </div>
              <span>Browse Jobs</span>
            </Link>
            {isAuthenticated ? (
              <>
                <Link
                  to={getDashboardLink()}
                  className="flex items-center gap-3 text-sm font-medium p-3 hover:bg-muted rounded-lg transition-all duration-200 hover:translate-x-1"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                  <span>Dashboard</span>
                </Link>
                <div className="flex items-center gap-3 text-sm p-3 bg-muted/50 rounded-lg">
                  <div className="h-8 w-8 rounded-md bg-secondary flex items-center justify-center">
                    <User className="h-4 w-4 text-secondary-foreground" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-medium">{currentUser?.name}</span>
                    <span className="text-xs text-muted-foreground capitalize">{currentUser?.role.replace('_', ' ')}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="flex items-center gap-3 justify-start p-3 h-auto hover:bg-destructive/10 hover:text-destructive transition-all duration-200"
                >
                  <div className="h-8 w-8 rounded-md bg-destructive/10 flex items-center justify-center">
                    <LogOut className="h-4 w-4 text-destructive" />
                  </div>
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <Button variant="ghost" size="sm" asChild className="flex items-center gap-3 justify-start p-3 h-auto">
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <div className="h-8 w-8 rounded-md bg-primary/10 flex items-center justify-center">
                      <User className="h-4 w-4 text-primary" />
                    </div>
                    <span>Sign In</span>
                  </Link>
                </Button>
                <Button size="sm" asChild className="flex items-center gap-3 justify-start p-3 h-auto">
                  <Link to="/register" onClick={() => setMobileMenuOpen(false)}>
                    <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center">
                      <Briefcase className="h-4 w-4 text-primary-foreground" />
                    </div>
                    <span>Get Started</span>
                  </Link>
                </Button>
              </div>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

