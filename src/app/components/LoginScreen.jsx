"use client";

import React from 'react';
import { signIn } from 'next-auth/react'; 
import { 
  Rocket, 
  CheckCircle2, 
  Github, 
  Zap, 
  Globe 
} from 'lucide-react';

const LoginScreen = ({ isDarkMode = false }) => {
  return (
    <div className={`min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .hero-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .glass-white {
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }

        .glass-dark {
          background: rgba(31, 41, 55, 0.95);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(75, 85, 99, 0.2);
        }

        .btn-premium {
          background: linear-gradient(135deg, #06B6D4, #0891B2);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }

        .btn-premium::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.6s;
        }

        .btn-premium:hover::before {
          left: 100%;
        }

        .btn-premium:hover {
          background: linear-gradient(135deg, #0891B2, #0E7490);
          transform: translateY(-2px);
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.3);
        }

        .float-animation {
          animation: float 6s ease-in-out infinite;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }

        .slide-up {
          animation: slideUp 0.8s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .premium-shadow {
          box-shadow: 
            0 1px 3px 0 rgba(0, 0, 0, 0.1), 
            0 1px 2px 0 rgba(0, 0, 0, 0.06);
        }

        .premium-shadow-xl {
          box-shadow: 
            0 20px 25px -5px rgba(0, 0, 0, 0.1), 
            0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }

        .github-btn {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .github-btn:hover {
          background: linear-gradient(135deg, #24292e, #1a1e22);
          transform: translateY(-2px);
          box-shadow: 0 15px 30px rgba(36, 41, 46, 0.4);
        }

        .text-rendering {
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        @media (max-width: 640px) {
          .hero-content {
            padding: 2rem 1rem;
          }
        }

        /* Touch targets for mobile */
        @media (max-width: 768px) {
          button {
            min-height: 44px;
            min-width: 44px;
          }
        }
      `}</style>

      <div className="w-full max-w-6xl mx-auto text-rendering">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Hero Content */}
          <div className="slide-up">
            <div className="text-center lg:text-left">
              <div className="inline-flex items-center space-x-3 mb-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center premium-shadow-xl float-animation`}>
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    DeployMate
                  </h1>
                  <p className={`text-lg ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'} font-semibold`}>
                    Enterprise
                  </p>
                </div>
              </div>

              <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'} leading-tight`}>
                Deploy with <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 to-blue-600">Confidence</span>
              </h2>

              <p className={`text-lg sm:text-xl mb-8 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} max-w-2xl`}>
                Streamline your deployment workflow with seamless GitHub integration, real-time monitoring, and enterprise-grade security.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
                {[
                  { icon: CheckCircle2, title: 'Secure OAuth', desc: 'Enterprise security' },
                  { icon: Zap, title: 'Lightning Fast', desc: 'Deploy in seconds' },
                  { icon: Globe, title: 'Global CDN', desc: 'Worldwide reach' }
                ].map((feature, index) => (
                  <div
                    key={index}
                    className={`text-center p-4 rounded-xl ${isDarkMode ? 'bg-gray-800/50 border-gray-700' : 'bg-white/50 border-gray-200'} border backdrop-blur-sm`}
                    style={{ animationDelay: `${index * 200 + 400}ms` }}
                  >
                    <feature.icon className={`w-6 h-6 mx-auto mb-2 ${isDarkMode ? 'text-cyan-400' : 'text-cyan-500'}`} />
                    <h3 className={`font-semibold text-sm ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                      {feature.title}
                    </h3>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {feature.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side - Login Card */}
          <div className="slide-up" style={{ animationDelay: '200ms' }}>
            <div className={`${isDarkMode ? 'glass-dark' : 'glass-white'} rounded-2xl sm:rounded-3xl premium-shadow-xl p-8 sm:p-12`}>
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-900 to-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-6 premium-shadow-xl">
                  <Github className="w-8 h-8 text-white" />
                </div>
                
                <h3 className={`text-2xl sm:text-3xl font-bold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Welcome Back
                </h3>
                
                <p className={`text-base sm:text-lg ${isDarkMode ? 'text-gray-300' : 'text-gray-600'} mb-8`}>
                  Sign in with your GitHub account to access your deployment dashboard and manage your projects.
                </p>
              </div>

              <div className="space-y-6">
                <button
                  onClick={() => signIn('github')}
                  className="github-btn w-full bg-gradient-to-r from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 text-white px-6 py-4 rounded-xl font-semibold flex items-center justify-center space-x-3 premium-shadow-xl min-h-[56px] text-base sm:text-lg"
                >
                  <Github className="w-6 h-6" />
                  <span>Continue with GitHub</span>
                </button>

                <div className="relative">
                  <div className={`absolute inset-0 flex items-center ${isDarkMode ? 'text-gray-600' : 'text-gray-400'}`}>
                    <div className={`w-full border-t ${isDarkMode ? 'border-gray-600' : 'border-gray-300'}`}></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className={`px-4 ${isDarkMode ? 'bg-gray-800 text-gray-400' : 'bg-white text-gray-500'}`}>
                      Secure OAuth 2.0 Authentication
                    </span>
                  </div>
                </div>

                <div className={`text-center space-y-3 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'} text-sm`}>
                  <div className="flex items-center justify-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>Secure & Private</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>No Password Required</span>
                    </div>
                  </div>
                  <p className="text-xs">
                    By signing in, you agree to our Terms of Service and Privacy Policy
                  </p>
                </div>
              </div>

              {/* Status Indicator */}
              <div className={`mt-8 pt-6 border-t ${isDarkMode ? 'border-gray-600' : 'border-gray-200'}`}>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <span className={`text-sm ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'} font-medium`}>
                    All Systems Operational
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '50K+', label: 'Deployments' },
            { value: '99.9%', label: 'Uptime' },
            { value: '2.1s', label: 'Avg Deploy Time' },
            { value: '150+', label: 'Countries' }
          ].map((stat, index) => (
            <div
              key={index}
              className="slide-up"
              style={{ animationDelay: `${index * 100 + 600}ms` }}
            >
              <div className={`text-2xl sm:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'} mb-1`}>
                {stat.value}
              </div>
              <div className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;