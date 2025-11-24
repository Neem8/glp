import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient'; // Adjust path if needed
import { useNavigate } from 'react-router-dom'; 

function ProtectedRoute({ children }) {
  // We use the navigate hook to send the user to the login page
  const navigate = useNavigate();
  
  // State to track if the session check is complete
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Function to check the user's session status
    const checkSession = async () => {
      try {
        // This attempts to retrieve the current user session from Supabase
        const { data: { session } } = await supabase.auth.getSession();
        
        if (session) {
          // User is logged in
          setIsAuthenticated(true);
        } else {
          // User is NOT logged in, redirect them to the login page
          navigate('/login'); 
        }
      } catch (error) {
        console.error("Authentication check failed:", error);
        navigate('/login'); // Fallback to redirect on error
      } finally {
        setLoading(false);
      }
    };

    checkSession();
    
    // Optional: Add a listener for real-time auth changes (like logging out in another tab)
    const { data: authListener } = supabase.auth.onAuthStateChange(
        (event, session) => {
            if (event === 'SIGNED_OUT' || !session) {
                navigate('/login');
            } else if (event === 'SIGNED_IN' && session) {
                setIsAuthenticated(true);
            }
        }
    );

    // Cleanup the listener when the component unmounts
    return () => {
        if (authListener && authListener.subscription) {
            authListener.subscription.unsubscribe();
        }
    };
  }, [navigate]); // navigate is a dependency of useEffect

  if (loading) {
    // Show a minimal loading state while the session check runs
    return <div>Checking authentication...</div>;
  }

  // If authenticated, render the children (the protected page, like Dashboard)
  return isAuthenticated ? children : null;
}

export default ProtectedRoute;