import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Cpu, TrendingUp, BarChart3, Shield, Sparkles } from 'lucide-react';
import heroBg from '@/assets/hero-bg.jpg';

const Index = () => {
  return (
    <div className="min-h-screen bg-foreground overflow-hidden">
      {/* Hero Section */}
      <div 
        className="relative min-h-screen flex flex-col"
        style={{
          backgroundImage: `url(${heroBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/80 via-foreground/60 to-foreground/90" />
        
        {/* Navigation */}
        <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
              <Cpu className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-primary-foreground">
              Sales Vision AI
            </span>
          </div>
          <Link to="/login">
            <Button 
              variant="outline" 
              className="border-primary/50 text-primary-foreground bg-primary/10 hover:bg-primary/20 hover:border-primary backdrop-blur-sm transition-all duration-300"
            >
              <Shield className="w-4 h-4 mr-2" />
              Admin Login
            </Button>
          </Link>
        </nav>

        {/* Hero Content */}
        <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="animate-fade-in" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Analytics Platform</span>
            </div>
          </div>
          
          <h1 
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground max-w-4xl leading-tight mb-6 animate-fade-in"
            style={{ animationDelay: '0.2s' }}
          >
            Transform Your{' '}
            <span className="gradient-text">Electronics Sales</span>{' '}
            with AI Vision
          </h1>
          
          <p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 animate-fade-in"
            style={{ animationDelay: '0.3s' }}
          >
            Harness the power of artificial intelligence to predict demand, optimize inventory, 
            and maximize profits across all your electronics categories.
          </p>
          
          <div 
            className="flex flex-col sm:flex-row gap-4 animate-fade-in"
            style={{ animationDelay: '0.4s' }}
          >
            <Link to="/login">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-primary via-accent to-secondary text-primary-foreground font-semibold px-8 py-6 text-lg rounded-xl hover-lift shadow-glow"
              >
                Access Dashboard
                <TrendingUp className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Features Preview */}
        <div className="relative z-10 px-6 md:px-12 pb-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { icon: TrendingUp, title: 'Sales Prediction', desc: 'AI-powered forecasting for all products' },
              { icon: BarChart3, title: 'Real-time Analytics', desc: 'Live dashboards and insights' },
              { icon: Shield, title: 'Secure Platform', desc: 'Enterprise-grade security' },
            ].map((feature, i) => (
              <div 
                key={feature.title}
                className="glass-card rounded-2xl p-6 hover-lift animate-fade-in"
                style={{ animationDelay: `${0.5 + i * 0.1}s` }}
              >
                <feature.icon className="w-10 h-10 text-primary mb-4" />
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
