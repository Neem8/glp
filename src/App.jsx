import React from 'react';
// 1. Import Routes and Route from react-router-dom
import { Routes, Route } from 'react-router-dom';

// 2. Import all components (we need to create the login/signup pages next)
import Admin from './pages/Admin.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';       // To be created in Step 4
import Signup from './pages/Signup.jsx';     // To be created in Step 4
import LogForm from './pages/LogForm.jsx';   // To be created in Step 6
import AffiliateProducts from './pages/AffiliateProducts.jsx'; // To be created in Step 8
// import Home from './pages/Home.jsx'; // If you want a public landing page

import './App.css'; 

function App() {
  // Removed unnecessary useState(0) and imports (reactLogo, viteLogo)

  return (
    // The main container for all your application routes
    <div className="App">
      <Routes>
        {/* ----------------- Public Routes ----------------- */}
        
        {/* The landing page could be the login page, or a separate Home page */}
        <Route path="/" element={<Login />} /> 
        <Route path="/admin" element={<Admin />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Publicly accessible page for monetization (no login required) */}
        <Route path="/affiliate-products" element={<AffiliateProducts />} /> 

        {/* ----------------- Protected Routes ----------------- */}
        
        {/* All sensitive routes are wrapped by the ProtectedRoute component */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        
        {/* The Injection/Symptom Logging Form (Step 6) */}
        <Route 
          path="/log" 
          element={
            <ProtectedRoute>
              <LogForm />
            </ProtectedRoute>
          } 
        />
        
        {/* TODO: Add Admin Route here later (Step 7) */}
        {/* <Route path="/admin" element={<ProtectedRoute><Admin /></ProtectedRoute>} /> */}

        {/* Catch-all for 404 Not Found Pages */}
        <Route path="*" element={<h1>404: Page Not Found</h1>} />
      </Routes>
    </div>
  );
}

export default App;