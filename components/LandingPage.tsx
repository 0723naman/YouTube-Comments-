import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/Button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useSession } from '../hooks/useSession';
import { supabase } from '../lib/supabase';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { session } = useSession();

  const handleAction = async () => {
    if (session) {
      navigate('/dashboard');
    } else {
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          scopes: 'https://www.googleapis.com/auth/youtube.readonly'
        }
      });
    }
  };

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-24 md:py-32 lg:py-40 flex flex-col items-center text-center px-4 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-8 backdrop-blur-sm">
          <Sparkles className="mr-2 h-3.5 w-3.5" />
          <span>New: AI Sentiment Analysis 2.0</span>
        </div>
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-900 max-w-4xl mb-6">
          Turn YouTube comments into <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-violet-600 to-indigo-600">superfans & sponsors</span>
        </h1>
        
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl mb-10 leading-relaxed">
          Connect your channel to get instant AI insights on audience sentiment, 
          identify your most loyal superfans, and discover sponsorship opportunities hidden in your comments.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <Button 
            size="lg" 
            className="text-lg px-8 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all"
            onClick={handleAction}
          >
            {session ? 'Go to Dashboard' : 'Start free scan'}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8"
          >
            View Demo
          </Button>
        </div>
        
        <div className="mt-16 text-sm text-slate-400">
          Trusted by 10,000+ creators • No credit card required
        </div>
      </section>
    </div>
  );
};