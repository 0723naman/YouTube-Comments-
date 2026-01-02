import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Youtube, LayoutDashboard, Home, LogOut } from 'lucide-react';
import { cn } from '../lib/utils';
import { useSession } from '../hooks/useSession';
import { Button } from './ui/Button';
import { supabase } from '../lib/supabase';

interface LayoutProps {
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { session, loading } = useSession();
  const isDashboard = location.pathname.startsWith('/dashboard');

  const handleSignIn = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        scopes: 'https://www.googleapis.com/auth/youtube.readonly'
      }
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-900">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Youtube className="h-6 w-6 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">Tubelytics AI</span>
          </Link>
          
          <nav className="flex items-center space-x-4">
            {!loading && session ? (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => navigate('/dashboard')}
                  className={cn("text-sm font-medium", isDashboard ? "text-primary" : "text-slate-600")}
                >
                  {session.user?.user_metadata?.full_name || session.user?.email || 'Dashboard'}
                </Button>
              </>
            ) : (
              !loading && (
                <Button onClick={handleSignIn} size="sm">
                  Get started free
                </Button>
              )
            )}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© 2026 Tubelytics. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};