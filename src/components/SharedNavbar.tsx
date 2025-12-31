import React from 'react';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SharedNavbar = () => {
  const navigate = useNavigate();
  
  const handleLogin = () => {
    alert('Login functionality would redirect to authentication page.');
  };
  
  const handleRequestDemo = () => {
    alert('Demo request submitted! Our team will contact you within 24 hours.');
  };

  return (
    <nav className="sticky top-0 z-50 glass border-b border-border/50 backdrop-blur-md">
      <div className="max-w-full px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">PulseGrade</span>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => navigate('/')} 
              className="text-muted-foreground hover:text-primary transition-colors font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => navigate('/problem')} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Problem
            </button>
            <button 
              onClick={() => navigate('/solution')} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              Solution
            </button>
            <button 
              onClick={() => navigate('/how-it-helps')} 
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              How it Helps
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <Button 
              variant="outline" 
              onClick={handleLogin}
              className="border-primary/30 text-primary hover:bg-primary/10 interactive"
            >
              Login
            </Button>
            <Button 
              onClick={handleRequestDemo}
              className="bg-gradient-to-r from-primary to-primary-glow hover:shadow-glow transition-all duration-300 btn-glow"
            >
              Request Demo
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default SharedNavbar;