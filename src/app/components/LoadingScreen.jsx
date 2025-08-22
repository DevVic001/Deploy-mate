"use client";

import React from 'react';
import { Rocket } from 'lucide-react';

const LoadingScreen = ({ isDarkMode = false }) => {
  return (
    <div className={`min-h-screen flex items-center justify-center ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .loading-bounce {
          animation: loading-bounce 1.4s infinite ease-in-out both;
        }

        .loading-bounce:nth-child(1) { animation-delay: -0.32s; }
        .loading-bounce:nth-child(2) { animation-delay: -0.16s; }

        @keyframes loading-bounce {
          0%, 80%, 100% { 
            transform: scale(0);
          } 40% { 
            transform: scale(1.0);
          }
        }

        .pulse-glow {
          animation: pulse-glow 2s infinite;
        }

        @keyframes pulse-glow {
          0%, 100% { 
            opacity: 1; 
            box-shadow: 0 0 20px rgba(6, 182, 212, 0.3);
          }
          50% { 
            opacity: 0.8; 
            box-shadow: 0 0 40px rgba(6, 182, 212, 0.5);
          }
        }

        .text-rendering {
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>

      <div className="text-center text-rendering">
        <div className={`w-20 h-20 mx-auto mb-8 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center pulse-glow`}>
          <Rocket className="w-10 h-10 text-white" />
        </div>
        
        <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          DeployMate
        </h2>
        
        <div className="flex justify-center space-x-2 mb-6">
          <div className={`w-3 h-3 rounded-full loading-bounce ${isDarkMode ? 'bg-cyan-400' : 'bg-cyan-500'}`}></div>
          <div className={`w-3 h-3 rounded-full loading-bounce ${isDarkMode ? 'bg-cyan-400' : 'bg-cyan-500'}`}></div>
          <div className={`w-3 h-3 rounded-full loading-bounce ${isDarkMode ? 'bg-cyan-400' : 'bg-cyan-500'}`}></div>
        </div>
        
        <p className={`text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Loading your workspace...
        </p>
      </div>
    </div>
  );
};

export default LoadingScreen;