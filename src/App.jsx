import React from 'react';
import { AuthProvider } from './features/auth/context/AuthContext';
import Navbar from './components/layout/Navbar';

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen bg-gradient-to-b from-gray-900 to-black">
        <Navbar />
        <div className="pt-32 px-4 text-center">
          <h1 className="text-white text-4xl font-bold mb-4">Welcome to STREAMIO</h1>
          <p className="text-gray-400">Your streaming experience starts here</p>
        </div>
      </div>
    </AuthProvider>
  );
}

export default App;