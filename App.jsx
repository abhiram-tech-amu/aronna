import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import AuthModal from './components/AuthModal';
import LandingPage from './pages/LandingPage';
import Marketplace from './pages/Marketplace';

function App() {
  const [user, setUser] = useState(null);
  const [showLanding, setShowLanding] = useState(true);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authInitialView, setAuthInitialView] = useState('login');

  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        fetchProfile(session.user);
        setShowLanding(false);
      }
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session) {
        fetchProfile(session.user);
        setShowLanding(false);
        setIsAuthOpen(false);
      } else {
        setUser(null);
        setShowLanding(true);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (sessionUser) => {
    // Basic user info from auth, in a real app query 'profiles' table
    const userData = {
      name: sessionUser.user_metadata.name || sessionUser.email.split('@')[0],
      email: sessionUser.email,
      id: sessionUser.id,
      avatar: sessionUser.user_metadata.avatar_url
    };
    setUser(userData);
  };

  const openAuth = (view = 'login') => {
    setAuthInitialView(view);
    setIsAuthOpen(true);
  };

  return (
    <>
      {showLanding && !user ? (
        <LandingPage
          onLoginClick={() => openAuth('login')}
          onSignupClick={() => openAuth('signup')}
        />
      ) : (
        <Marketplace
          user={user}
          onOpenAuth={() => openAuth('login')}
        />
      )}

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        initialView={authInitialView}
      />
    </>
  );
}

export default App;
