import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../hooks/useSession';
import { supabase } from '../lib/supabase';
import { Button } from './ui/Button';
import { Loader2 } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { session, loading } = useSession();
  const navigate = useNavigate();
  
  useEffect(() => {
    if (!loading && !session) {
      navigate('/');
    }
  }, [session, loading, navigate]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!session) return null;
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            Tubelytics Dashboard
          </h1>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-purple-600 hover:bg-purple-700 transition-colors text-white rounded-lg font-medium shadow-sm">
              🔄 Sync channel
            </button>
            <button 
              onClick={handleSignOut}
              className="px-4 py-2 bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 transition-colors rounded-lg font-medium shadow-sm"
            >
              Logout
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Videos</h3>
            <div className="text-3xl font-bold text-purple-600">--</div>
            <p className="text-sm text-slate-500 mt-2">Analyzed content</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Sentiment</h3>  
            <div className="text-3xl font-bold text-green-600">--</div>
            <p className="text-sm text-slate-500 mt-2">Positive engagement</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg border border-slate-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Superfans</h3>
            <div className="text-3xl font-bold text-blue-600">--</div>
            <p className="text-sm text-slate-500 mt-2">Active community members</p>
          </div>
        </div>
      </div>
    </div>
  );
};