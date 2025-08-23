"use client"; 

import React, { useState, useEffect } from 'react'; 
import {signOut, useSession} from 'next-auth/react';
import LoadingScreen from './components/LoadingScreen';
import LoginScreen from './components/LoginScreen';
import { 
  LayoutDashboard, 
  Rocket, 
  Settings, 
  User,  
  CheckCircle2, 
  KeyRound,
  Bell,
  Github,
  Clock, 
  AlertCircle,   
  Search,
  MoreHorizontal,
  Moon,
  Sun,
  X,
  Star,
  GitBranch,
  Calendar, 
  ExternalLink,
  Menu,
  Home, 
  Zap, 
  Globe,
  Plus,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react';

export default function DeveloperDashboard() { 
  const [activeNav, setActiveNav] = useState('dashboard');
  const [myRepos, setMyRepos] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showGithubModal, setShowGithubModal] = useState(false);
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [formData, setFormData] = useState({
    branch: 'main',
    environment: 'production',
    buildCommand: '',
    startCommand: '',
    outputDir: '',
    nodeVersion: '',
    installCommand: '',
  }); 
  const [isFetching, setIsFetching] = useState(false);  
  const [isDeploying, setIsDeploying] = useState(false);
  const [envVars, setEnvVars] = useState([
    { id: 1, name: 'NODE_ENV', value: 'production', visible: false },
    { id: 2, name: 'DATABASE_URL', value: 'postgres://user:pass@localhost:5432/db', visible: false }
  ]);
  const [newEnvVar, setNewEnvVar] = useState({ name: '', value: '' });

  // Environment Variables Functions
  const addEnvVar = () => {
    if (newEnvVar.name.trim() && newEnvVar.value.trim()) {
      const newVar = {
        id: Date.now(),
        name: newEnvVar.name.trim(),
        value: newEnvVar.value.trim(),
        visible: false
      };
      setEnvVars([...envVars, newVar]);
      setNewEnvVar({ name: '', value: '' });
    }
  };

  const removeEnvVar = (id) => {
    setEnvVars(envVars.filter(env => env.id !== id));
  };

  const toggleEnvVisibility = (id) => {
    setEnvVars(envVars.map(env => 
      env.id === id ? { ...env, visible: !env.visible } : env
    ));
  };

  const updateEnvVar = (id, field, value) => {
    setEnvVars(envVars.map(env => 
      env.id === id ? { ...env, [field]: value } : env
    ));
  };
 
  // Detect screen size
  useEffect(() => {
    const checkIsMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    checkIsMobile();
    window.addEventListener('resize', checkIsMobile);
    return () => window.removeEventListener('resize', checkIsMobile);
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };


  //fetch repos from connected github
 const fetchRepos = async () => { 
  setIsFetching(true);
const query = `
  query GetRepos($first: Int!) {
    repositories(first: $first) {
      id
      name
      description
      language
      stars
      lastUpdated
      private
      defaultBranch
      url
    }
  }
`;


  const variables = { first: 10 }; //fetch 5 repos

  const res = await fetch('/api/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      query,
      variables,
    }),
  });

  const json = await res.json();  

  if (json.errors) {
    console.error(json.errors); 
      setIsFetching(false);
    return;
  }

  console.log(json.data.repositories); 
  setMyRepos(json.data.repositories);
  await new Promise(resolve => setTimeout(resolve, 3000));
  setShowGithubModal(true); 
   setIsFetching(false);
};



//Handle deployment Here
const handleSubmit = async (e) => {
   e.preventDefault();
 //check if the requred fields are not empty   
if (
    !formData.branch.trim() ||
    !formData.environment.trim() ||
    !formData.startCommand.trim() ||
    !formData.outputDir.trim() ||
    !formData.nodeVersion.trim() ||
    !formData.installCommand.trim()
  ) {
    alert("⚠️ Please fill in all required fields before submitting.");
    return;
  } 
 

   // validate envVars (optional overall, but if present, both fields must be filled)
  for (let env of envVars) {
    if ((!env.name.trim() && env.value.trim()) || (env.name.trim() && !env.value.trim())) {
      alert("⚠️ Each environment variable must have both name and value.");
      return;
    }
  } 

  // combine everything into one payload
const payload = {
  ...formData,
  envVars: envVars.map(({ id, visible, ...rest }) => rest),
};



  try { 
    setIsDeploying(true);
    console.log("🚀 Deployment payload:", payload);
    const res = await fetch("/api/deploy", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    console.log("Deployment started:", data);
  } catch (err) {
    console.error("Deployment failed", err);
  } finally {
    setIsDeploying(false);
  }
};


  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // // GitHub repositories dummy data
  // const githubRepos = [
  //   {
  //     id: 1,
  //     name: 'portfolio-website',
  //     description: 'Modern portfolio built with Next.js and Tailwind CSS',
  //     language: 'TypeScript',
  //     stars: 24,
  //     lastUpdated: '2 days ago',
  //     private: false,
  //     defaultBranch: 'main'
  //   },
  //   {
  //     id: 2,
  //     name: 'e-commerce-api',
  //     description: 'RESTful API for e-commerce platform with authentication',
  //     language: 'Node.js',
  //     stars: 15,
  //     lastUpdated: '5 hours ago',
  //     private: true,
  //     defaultBranch: 'main'
  //   },
  //   {
  //     id: 3,
  //     name: 'react-dashboard',
  //     description: 'Enterprise dashboard with real-time analytics',
  //     language: 'React',
  //     stars: 45,
  //     lastUpdated: '1 week ago',
  //     private: false,
  //     defaultBranch: 'develop'
  //   },
  //   {
  //     id: 4,
  //     name: 'microservice-auth',
  //     description: 'JWT authentication microservice with Redis caching',
  //     language: 'Python',
  //     stars: 8,
  //     lastUpdated: '3 days ago',
  //     private: true,
  //     defaultBranch: 'main'
  //   },
  //   {
  //     id: 5,
  //     name: 'mobile-app-backend',
  //     description: 'GraphQL backend for mobile application',
  //     language: 'Go',
  //     stars: 32,
  //     lastUpdated: '1 day ago',
  //     private: false,
  //     defaultBranch: 'main'
  //   },
  //   {
  //     id: 6,
  //     name: 'data-pipeline',
  //     description: 'ETL pipeline for processing large datasets',
  //     language: 'Python',
  //     stars: 67,
  //     lastUpdated: '4 hours ago',
  //     private: true,
  //     defaultBranch: 'production'
  //   }
  // ];

  const deployments = [
    { id: 1, repo: 'portfolio-website', status: 'success', time: '2 minutes ago', env: 'production', commits: 12, duration: '2m 14s' },
    { id: 2, repo: 'api-gateway', status: 'pending', time: '5 minutes ago', env: 'staging', commits: 8, duration: '1m 45s' },
    { id: 3, repo: 'microservice-auth', status: 'failed', time: '12 minutes ago', env: 'development', commits: 5, duration: '3m 12s' },
    { id: 4, repo: 'dashboard-ui', status: 'success', time: '1 hour ago', env: 'production', commits: 15, duration: '1m 58s' }
  ];

  const getStatusIcon = (status) => {
    switch (status) {
      case 'success': return <CheckCircle2 className={`w-4 h-4 ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />;
      case 'pending': return <Clock className={`w-4 h-4 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} />;
      case 'failed': return <AlertCircle className={`w-4 h-4 ${isDarkMode ? 'text-red-400' : 'text-red-600'}`} />;
      default: return null;
    }
  };

  const getStatusBadge = (status) => {
    const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium";
    if (isDarkMode) {
      switch (status) {
        case 'success': return `${baseClasses} bg-emerald-500/20 text-emerald-400 border border-emerald-500/30`;
        case 'pending': return `${baseClasses} bg-amber-500/20 text-amber-400 border border-amber-500/30`;
        case 'failed': return `${baseClasses} bg-red-500/20 text-red-400 border border-red-500/30`;
        default: return baseClasses;
      }
    } else {
      switch (status) {
        case 'success': return `${baseClasses} bg-emerald-50 text-emerald-700 border border-emerald-200`;
        case 'pending': return `${baseClasses} bg-amber-50 text-amber-700 border border-amber-200`;
        case 'failed': return `${baseClasses} bg-red-50 text-red-700 border border-red-200`;
        default: return baseClasses;
      }
    }
  };

  const getLanguageColor = (language) => {
    const colors = {
      'TypeScript': 'bg-blue-500',
      'JavaScript': 'bg-yellow-500',
      'Node.js': 'bg-green-500',
      'React': 'bg-cyan-500',
      'Python': 'bg-blue-600',
      'Go': 'bg-cyan-600',
      'Java': 'bg-orange-500'
    };
    return colors[language] || 'bg-gray-500';
  };

  const navigationItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', mobileIcon: Home },
    { id: 'deployments', icon: Rocket, label: 'Deployments', mobileIcon: Rocket },
    { id: 'settings', icon: Settings, label: 'Settings', mobileIcon: Settings }, 
    { id: 'profile', icon: User, label: 'Profile', mobileIcon: User },
    { id: 'logout', icon: User, label: 'Logout', mobileIcon: User },
  ]; 

  //initialize session  to track user's session
 const { data: session, status } = useSession(); 

  if (status === "loading") return <LoadingScreen />;
  if (!session) return <LoginScreen />
  return (
    <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`}>
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .premium-shadow {
          box-shadow: 
            0 1px 3px 0 rgba(0, 0, 0, 0.1), 
            0 1px 2px 0 rgba(0, 0, 0, 0.06);
        }

        .premium-shadow-lg {
          box-shadow: 
            0 10px 15px -3px rgba(0, 0, 0, 0.1), 
            0 4px 6px -2px rgba(0, 0, 0, 0.05);
        }

        .premium-shadow-xl {
          box-shadow: 
            0 20px 25px -5px rgba(0, 0, 0, 0.1), 
            0 10px 10px -5px rgba(0, 0, 0, 0.04);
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

        .input-premium {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .input-premium.light {
          border: 1.5px solid #E5E7EB;
        }

        .input-premium.light:focus {
          border-color: #06B6D4;
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.1);
          transform: translateY(-1px);
        }

        .input-premium.dark {
          border: 1.5px solid #374151;
          background: #1F2937;
          color: #F9FAFB;
        }

        .input-premium.dark:focus {
          border-color: #06B6D4;
          box-shadow: 0 0 0 3px rgba(6, 182, 212, 0.2);
          transform: translateY(-1px);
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

        .btn-danger {
          background: linear-gradient(135deg, #EF4444, #DC2626);
          transition: all 0.3s ease;
        }

        .btn-danger:hover {
          background: linear-gradient(135deg, #DC2626, #B91C1C);
          transform: translateY(-1px);
        }

        .btn-success {
          background: linear-gradient(135deg, #10B981, #059669);
          transition: all 0.3s ease;
        }

        .btn-success:hover {
          background: linear-gradient(135deg, #059669, #047857);
          transform: translateY(-1px);
        }

        .nav-item-premium {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
        }

        .nav-item-premium::after {
          content: '';
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 0;
          height: 0;
          background: linear-gradient(to right, #06B6D4, #3B82F6);
          transition: all 0.3s ease;
          border-radius: 2px 0 0 2px;
        }

        .nav-item-premium.active::after {
          width: 4px;
          height: 60%;
        }

        .deployment-row {
          transition: all 0.2s ease;
        }

        .deployment-row.light:hover {
          background-color: rgba(6, 182, 212, 0.02);
          transform: translateX(4px);
        }

        .deployment-row.dark:hover {
          background-color: rgba(6, 182, 212, 0.05);
          transform: translateX(4px);
        }

        .repo-card {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
        }

        .repo-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 40px rgba(6, 182, 212, 0.15);
        }

        .repo-card.selected {
          border-color: #06B6D4;
          background: linear-gradient(135deg, rgba(6, 182, 212, 0.05), rgba(6, 182, 212, 0.02));
        }

        .env-var-card {
          transition: all 0.3s ease;
          border-left: 3px solid transparent;
        }

        .env-var-card:hover {
          border-left-color: #06B6D4;
          transform: translateX(2px);
        }

        .env-input {
          transition: all 0.3s ease;
        }

        .env-input:focus {
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(6, 182, 212, 0.15);
        }

        .pulse-dot {
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }

        .modal-backdrop {
          background: rgba(0, 0, 0, 0.8);
          backdrop-filter: blur(8px);
        }

        .modal-enter {
          animation: modalEnter 0.3s ease-out;
        }

        @keyframes modalEnter {
          from {
            opacity: 0;
            transform: scale(0.9) translateY(20px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }

        .hero-gradient {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .mobile-nav-enter {
          animation: mobileNavEnter 0.3s ease-out;
        }

        @keyframes mobileNavEnter {
          from {
            opacity: 0;
            transform: translateX(-100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .slide-up {
          animation: slideUp 0.3s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-bottom-nav {
          display: none;
        }

        /* Responsive Design */
        @media (max-width: 1280px) {
          .sidebar {
            width: 240px;
          }
        }

        @media (max-width: 1024px) {
          .sidebar {
            width: 64px;
          }
          .sidebar-text {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            z-index: 100;
            width: 280px;
          }
          .sidebar.open {
            transform: translateX(0);
          }
          .main-content {
            margin-left: 0;
          }
          .mobile-bottom-nav {
            display: flex;
          }
          .sidebar-text {
            display: block;
          }
        }

        /* Mobile optimizations */
        @media (max-width: 640px) {
          .hero-gradient {
            padding: 1rem;
          }
          .modal-content {
            margin: 0.5rem;
            border-radius: 1rem;
          }
          .deployment-row {
            padding: 1rem;
          }
          .repo-card {
            padding: 1rem;
          }
        }

        /* Touch targets for mobile */
        @media (max-width: 768px) {
          .nav-item-premium,
          .btn-premium,
          button {
            min-height: 44px;
            min-width: 44px;
          }
        }

        /* Hide scrollbar but keep functionality */
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }

        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Focus visible for accessibility */
        .focus-visible:focus {
          outline: 2px solid #06B6D4;
          outline-offset: 2px;
        }

        /* Improved text rendering */
        .text-rendering {
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        /* Line clamp utility */
        .line-clamp-2 {
          overflow: hidden;
          display: -webkit-box;
          -webkit-box-orient: vertical;
          -webkit-line-clamp: 2;
        }
      `}</style>

      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}   


      {/* GitHub Repository Selection Modal */}
      {showGithubModal && ( 
     <div className="fixed inset-0 z-5000 flex items-center justify-center bg-black/50 p-2 sm:p-4">
    <div className={`w-full max-w-6xl max-h-[95vh] overflow-hidden rounded-xl sm:rounded-2xl border ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'}`}>
            {/* Modal Header */}
            <div className={`px-4 sm:px-6 py-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'} border-b flex items-center justify-between`}>
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
                  <Github className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className={`text-lg sm:text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Select Repository to Deploy
                  </h2>
                  <p className={`text-xs sm:text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Choose from your GitHub repositories
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowGithubModal(false)}
                className={`p-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                  isDarkMode ? 'hover:bg-gray-700 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex flex-col pb-50 lg:flex-row h-[500px] sm:h-[600px]">  
              {/* Repository List */}
              <div className="flex-1 p-4 sm:p-6 overflow-y-auto scrollbar-hide">  
                <div className="space-y-3 sm:space-y-4">
                  {myRepos.map((repo) => (
                    <div
                      key={repo.id}
                      onClick={() => setSelectedRepo(repo)}
                      className={`repo-card p-4 sm:p-5 rounded-lg sm:rounded-xl border-2 transition-all ${
                        selectedRepo?.id === repo.id
                          ? 'selected border-cyan-500'
                          : isDarkMode
                          ? 'border-gray-600 hover:border-gray-500 bg-gray-700/50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-2 sm:space-x-3 flex-1 min-w-0">
                          <div className={`w-3 h-3 rounded-full ${getLanguageColor(repo.language)} flex-shrink-0`}></div>
                          <h3 className={`font-semibold text-base sm:text-lg truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            {repo.name}
                          </h3>
                          {repo.private && (
                            <span className={`px-2 py-0.5 text-xs rounded-full flex-shrink-0 ${
                              isDarkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-100 text-gray-600'
                            }`}>
                              Private
                            </span>
                          )}
                        </div>
                        <div className="flex items-center space-x-2 sm:space-x-3 flex-shrink-0">
                          <div className="flex items-center space-x-1">
                            <Star className={`w-4 h-4 ${isDarkMode ? 'text-yellow-400' : 'text-yellow-500'}`} />
                            <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                              {repo.stars}
                            </span>
                          </div>
                          <ExternalLink className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                        </div>
                      </div>
                      
                      <p className={`text-sm mb-4 line-clamp-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {repo.description}
                      </p>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-2">
                            <GitBranch className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                            <span className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                              {repo.defaultBranch}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Calendar className={`w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`} />
                            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {repo.lastUpdated}
                            </span>
                          </div>
                        </div>
                        <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          {repo.language}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Deployment Configuration */}
             <div className={`pb-12 w-full lg:w-96 ${isDarkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} border-l-0 lg:border-l border-t lg:border-t-0 p-4 sm:p-6 h-[calc(100vh-100px)] overflow-y-auto scrollbar-hide`}>
         <h3 className={`text-lg font-semibold mb-6 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                  Deployment Configuration
                </h3>
                
                {selectedRepo ? (
                  <div className="space-y-6">
                    <div className={`p-4 rounded-xl ${isDarkMode ? 'bg-gray-600' : 'bg-white'} border ${
                      isDarkMode ? 'border-gray-500' : 'border-gray-200'
                    }`}>
                      <h4 className={`font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Selected Repository
                      </h4>
                      <p className={`text-sm ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'} font-medium truncate`}>
                        {selectedRepo.name}
                      </p>
                      <p className={`text-xs mt-1 line-clamp-2 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {selectedRepo.description}
                      </p>
                    </div>

                    <div>
                      <label className={`block text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Branch
                      </label>
                      <select
                        value={formData.branch}
                        onChange={(e) => setFormData({...formData, branch: e.target.value})}
                        className={`w-full px-4 py-3 rounded-xl focus:outline-none transition-all appearance-none ${
                          isDarkMode 
                            ? 'bg-gray-800 border-gray-600 text-white focus:border-cyan-500' 
                            : 'bg-white border-gray-300 text-gray-900 focus:border-cyan-500'
                        }`}
                      >
                        <option value={selectedRepo.defaultBranch}>{selectedRepo.defaultBranch} (default)</option>
                        <option value="develop">develop</option>
                        <option value="staging">staging</option>
                        <option value="feature">feature/*</option>
                      </select>
                    </div>

                    <div>
                      <label className={`block text-sm font-semibold mb-3 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                        Environment
                      </label>
                      <div className="space-y-2">
                        {['production', 'staging', 'development'].map((env) => (
                          <label
                            key={env}
                            className={`flex items-center p-3 rounded-lg cursor-pointer transition-all min-h-[44px] ${
                              formData.environment === env
                                ? isDarkMode ? 'bg-cyan-500/20 border-cyan-500/40' : 'bg-cyan-50 border-cyan-200'
                                : isDarkMode ? 'bg-gray-800 border-gray-600 hover:bg-gray-700' : 'bg-white border-gray-200 hover:bg-gray-50'
                            } border`}
                          >
                            <input
                              type="radio"
                              name="environment"
                              value={env}
                              checked={formData.environment === env}
                              onChange={(e) => setFormData({...formData, environment: e.target.value})}
                              className="mr-3 text-cyan-500"
                            />
                            <span className={`capitalize font-medium ${
                              isDarkMode ? 'text-white' : 'text-gray-900'
                            }`}>
                              {env}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div> 



                    {/* building commands section */}  

                    <div>
  <label
    className={`block text-sm font-semibold mb-3 ${
      isDarkMode ? 'text-white' : 'text-gray-900'
    }`}
  >
    Node.js Version
  </label>

  <select
    value={formData.nodeVersion}
    onChange={(e) => setFormData({ ...formData, nodeVersion: e.target.value })}
    className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none transition-all ${
      isDarkMode 
        ? 'bg-gray-700 border-gray-600 text-white focus:border-cyan-500' 
        : 'bg-white border-gray-300 text-gray-900 focus:border-cyan-500'
    }`}
  >
    <option value="18.x">18.x (Recommended)</option>
    <option value="20.x">20.x (Latest)</option>
    <option value="16.x">16.x (Legacy)</option>
  </select>
</div>  



<div>
  <label
    className={`block text-sm font-semibold mb-3 ${
      isDarkMode ? 'text-white' : 'text-gray-900'
    }`}
  >
    Install Command
  </label>

  <input
    type="text"
    value={formData.installCommand}
    onChange={(e) => setFormData({ ...formData, installCommand: e.target.value })}
    placeholder="e.g. npm install, yarn install, pnpm install"
    className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none transition-all ${
      isDarkMode 
        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500' 
        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
    }`}
  />
</div>



       <div>
<label
  className={`block text-sm font-semibold mb-3 ${
    isDarkMode ? 'text-white' : 'text-gray-900'
  }`}
>
  Build Command (optional)
  </label>

  <input
    type="text"
    value={formData.buildCommand}
    onChange={(e) => setFormData({ ...formData, buildCommand: e.target.value })}
    placeholder="e.g. npm run build"
    className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none transition-all ${
      isDarkMode 
        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500' 
        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
    }`}
  />
</div>

<div>
  <label
  className={`block text-sm font-semibold mb-3 ${
    isDarkMode ? 'text-white' : 'text-gray-900'
  }`}
>Start Command
</label>

  <input
    type="text"
    value={formData.startCommand}
    onChange={(e) => setFormData({ ...formData, startCommand: e.target.value })}
    placeholder="e.g. npm start"
    className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none transition-all ${
      isDarkMode 
        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500' 
        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
    }`}
  />
</div>

<div>
  <label
  className={`block text-sm font-semibold mb-3 ${
    isDarkMode ? 'text-white' : 'text-gray-900'
  }`}
>
  Output Directory
  </label>

  <input
    type="text"
    value={formData.outputDir}
    onChange={(e) => setFormData({ ...formData, outputDir: e.target.value })}
    placeholder="e.g. build or .next"
    className={`w-full px-3 py-2 text-sm rounded-lg border focus:outline-none transition-all ${
      isDarkMode 
        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500' 
        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
    }`}
  />
</div>

                    

                    {/* Environment Variables Section */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <KeyRound className={`w-4 h-4 ${isDarkMode ? 'text-cyan-400' : 'text-cyan-600'}`} />
                          <label className={`text-sm font-semibold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                            Environment Variables
                          </label>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          isDarkMode ? 'bg-gray-600 text-gray-300' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {envVars.length} vars
                        </span>
                      </div>
                      
                      {/* Add New Environment Variable */}
                      <div className={`p-4 rounded-xl border-2 border-dashed mb-4 ${
                        isDarkMode ? 'border-gray-600 bg-gray-800/50' : 'border-gray-300 bg-gray-50/50'
                      }`}>
                        <div className="space-y-3">
                          <input
                            type="text"
                            placeholder="Variable name (e.g., API_KEY)"
                            value={newEnvVar.name}
                            onChange={(e) => setNewEnvVar({...newEnvVar, name: e.target.value})}
                            className={`env-input w-full px-3 py-2 text-sm rounded-lg border focus:outline-none transition-all ${
                              isDarkMode 
                                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500' 
                                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
                            }`}
                          />
                          <input
                            type="text"
                            placeholder="Variable value"
                            value={newEnvVar.value}
                            onChange={(e) => setNewEnvVar({...newEnvVar, value: e.target.value})}
                            className={`env-input w-full px-3 py-2 text-sm rounded-lg border focus:outline-none transition-all ${
                              isDarkMode 
                                ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-cyan-500' 
                                : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500 focus:border-cyan-500'
                            }`}
                          />
                          <button
                            onClick={addEnvVar}
                            disabled={!newEnvVar.name.trim() || !newEnvVar.value.trim()}
                            className={`btn-success w-full px-3 py-2 rounded-lg text-white text-sm font-medium flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all`}
                          >
                            <Plus className="w-4 h-4" />
                            <span>Add Variable</span>
                          </button>
                        </div>
                      </div>

                      {/* Environment Variables List */}
                      <div className="space-y-3 max-h-64 overflow-y-auto scrollbar-hide">
                        {envVars.map((envVar) => (
                          <div
                            key={envVar.id}
                            className={`env-var-card p-3 rounded-lg border ${
                              isDarkMode ? 'bg-gray-800 border-gray-600' : 'bg-white border-gray-200'
                            }`}
                          >
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <input
                                  type="text"
                                  value={envVar.name}
                                  onChange={(e) => updateEnvVar(envVar.id, 'name', e.target.value)}
                                  className={`flex-1 px-2 py-1 text-xs font-mono rounded border focus:outline-none transition-all ${
                                    isDarkMode 
                                      ? 'bg-gray-700 border-gray-600 text-cyan-400 focus:border-cyan-500' 
                                      : 'bg-gray-50 border-gray-300 text-cyan-700 focus:border-cyan-500'
                                  }`}
                                  placeholder="Variable name"
                                />
                                <button
                                  onClick={() => removeEnvVar(envVar.id)}
                                  className={`ml-2 p-1 rounded transition-colors ${
                                    isDarkMode ? 'hover:bg-red-500/20 text-red-400' : 'hover:bg-red-50 text-red-600'
                                  }`}
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                              <div className="flex items-center space-x-2">
                                <input
                                  type={envVar.visible ? "text" : "password"}
                                  value={envVar.value}
                                  onChange={(e) => updateEnvVar(envVar.id, 'value', e.target.value)}
                                  className={`flex-1 px-2 py-1 text-xs font-mono rounded border focus:outline-none transition-all ${
                                    isDarkMode 
                                      ? 'bg-gray-700 border-gray-600 text-white focus:border-cyan-500' 
                                      : 'bg-gray-50 border-gray-300 text-gray-900 focus:border-cyan-500'
                                  }`}
                                  placeholder="Variable value"
                                />
                                <button
                                  onClick={() => toggleEnvVisibility(envVar.id)}
                                  className={`p-1 rounded transition-colors ${
                                    isDarkMode ? 'hover:bg-gray-600 text-gray-400' : 'hover:bg-gray-200 text-gray-600'
                                  }`}
                                >
                                  {envVar.visible ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                        
                        {envVars.length === 0 && (
                          <div className={`text-center py-8 ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                            <KeyRound className="w-8 h-8 mx-auto mb-2 opacity-50" />
                            <p className="text-xs">No environment variables added</p>
                          </div>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={handleSubmit}
                      disabled={isDeploying}
                      className="btn-premium w-full px-6 py-3 rounded-xl font-semibold text-white flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed min-h-[44px]"
                    >
                      {isDeploying ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Deploying...</span>
                        </>
                      ) : (
                        <>
                          <Rocket className="w-5 h-5" />
                          <span>Deploy to {formData.environment}</span>
                        </>
                      )}
                    </button>
                  </div>
                ) : (
                  <div className={`text-center py-8 sm:py-12 ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                    <Github className="w-8 sm:w-12 h-8 sm:h-12 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">Select a repository to configure deployment</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Sidebar Navigation */}
      <nav className={`sidebar fixed top-0 left-0 h-full w-64 lg:w-72 ${isMobileMenuOpen ? 'open mobile-nav-enter' : ''} ${
        isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
      } border-r flex flex-col z-50 transition-all duration-300`}>
        {/* Logo Section */}
        <div className={`p-4 sm:p-6 ${isDarkMode ? 'border-gray-700' : 'border-gray-100'} border-b`}>
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center premium-shadow">
              <Rocket className="w-6 h-6 text-white" />
            </div>
            <div className="sidebar-text">
              <h1 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>DeployMate</h1>
              <p className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Enterprise</p>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <div className="flex-1 py-6 px-4">
          <div className="space-y-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => { 
                  setActiveNav(item.id); 
                  setIsMobileMenuOpen(false); 
                  if(item.id == 'logout') {
                     signOut();
                  }
                }}
                className={`nav-item-premium w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl text-left font-medium transition-all duration-300 min-h-[44px] ${
                  activeNav === item.id
                    ? `active ${isDarkMode ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-cyan-50 text-cyan-700 border border-cyan-100'}`
                    : `${isDarkMode ? 'text-gray-400 hover:text-white hover:bg-gray-700' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'}`
                }`}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="sidebar-text">{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* User Profile */}
        <div className={`p-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-100'} border-t`}>
          <div className={`flex items-center space-x-3 p-3 rounded-xl ${isDarkMode ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} cursor-pointer transition-colors min-h-[44px]`}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-semibold text-white">{session?.user?.name.charAt(0)}</span>
            </div>
            <div className="sidebar-text min-w-0">
              <p className={`text-sm font-medium truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>{session?.user?.name}</p>
              <p className={`text-xs truncate ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>Senior Developer</p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className={`main-content transition-all duration-300 ${isMobile ? 'ml-0' : 'ml-64 lg:ml-72'} ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        {/* Top Bar */}
        <header className={`${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b px-4 sm:px-8 py-4 sticky top-0 z-30`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* Mobile Menu Button */}
              <button
                onClick={toggleMobileMenu}
                className={`md:hidden p-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                  isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                <Menu className="w-5 h-5" />
              </button>
              
              <div>
                <h1 className={`text-xl sm:text-2xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Dashboard</h1>
                <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} mt-1 text-sm sm:text-base hidden sm:block`}>
                  Monitor and deploy your applications
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Dark Mode Toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                  isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
                }`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              {/* Search - Hidden on small screens */}
              <div className="relative hidden lg:block">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-gray-400' : 'text-gray-400'}`} />
                <input
                  type="text"
                  placeholder="Search projects..."
                  className={`pl-10 pr-4 py-2 w-48 xl:w-64 border rounded-lg text-sm focus:outline-none transition-all ${
                    isDarkMode 
                      ? 'border-gray-600 bg-gray-700 text-white placeholder-gray-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20' 
                      : 'border-gray-200 bg-white text-gray-900 placeholder-gray-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100'
                  }`}
                />
              </div>
              
              {/* Mobile Search Button */}
              <button className={`lg:hidden p-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
              }`}>
                <Search className="w-5 h-5" />
              </button>
              
              {/* Notifications */}
              <button className={`relative p-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center ${
                isDarkMode ? 'hover:bg-gray-700 text-gray-300' : 'hover:bg-gray-100 text-gray-600'
              }`}>
                <Bell className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </button>
              
              {/* Status - Hidden on small screens */}
              <div className={`hidden xl:flex items-center space-x-2 px-3 py-2 rounded-lg border ${
                isDarkMode 
                  ? 'bg-emerald-500/10 border-emerald-500/20' 
                  : 'bg-emerald-50 border-emerald-200'
              }`}>
                <div className="w-2 h-2 bg-emerald-500 rounded-full pulse-dot"></div>
                <span className={`text-sm font-medium ${isDarkMode ? 'text-emerald-400' : 'text-emerald-700'}`}>All Systems Operational</span>
              </div>
            </div>
          </div>
        </header>

        <div className="p-4 sm:p-8 space-y-6 sm:space-y-8 pb-20 md:pb-8">
          {/* Stats Cards - Mobile Optimized */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
            {[
              { label: 'Active Deployments', value: '12', icon: Rocket, color: 'from-blue-500 to-cyan-500', change: '+2.4%' },
              { label: 'Success Rate', value: '98.7%', icon: CheckCircle2, color: 'from-emerald-500 to-green-500', change: '+1.2%' },
              { label: 'Total Projects', value: '24', icon: Globe, color: 'from-purple-500 to-pink-500', change: '+4' },
              { label: 'Avg. Deploy Time', value: '2m 14s', icon: Zap, color: 'from-amber-500 to-orange-500', change: '-12s' }
            ].map((stat, index) => (
              <div
                key={index}
                className={`slide-up ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-xl sm:rounded-2xl premium-shadow-lg border p-4 sm:p-6`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`p-2 sm:p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
                    <stat.icon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </div>
                  <span className={`text-xs font-medium ${isDarkMode ? 'text-emerald-400' : 'text-emerald-600'}`}>
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className={`text-2xl sm:text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    {stat.value}
                  </p>
                  <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* GitHub Connection Card */}
          <div className={`slide-up ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-xl sm:rounded-2xl premium-shadow-lg border overflow-hidden`}>
            <div className="hero-gradient p-4 sm:p-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <Github className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="text-lg sm:text-xl font-bold text-white">Connect with GitHub</h2>
                  <p className="text-white/80 text-xs sm:text-sm">Automate deployment from your repositories</p>
                </div>
              </div>
            </div>
            
            <div className="p-4 sm:p-8">
              <div className="text-center">
                <div className="mb-6">
                  <div className="w-12 sm:w-16 h-12 sm:h-16 bg-gradient-to-br from-gray-900 to-gray-700 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <Github className="w-6 sm:w-8 h-6 sm:h-8 text-white" />
                  </div>
                  <h3 className={`text-lg sm:text-xl font-semibold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                    Seamless GitHub Integration
                  </h3>
                  <p className={`${isDarkMode ? 'text-gray-400' : 'text-gray-600'} max-w-md mx-auto text-sm sm:text-base`}>
                    Fetch repositories and streamline your deployment workflow
                  </p>
                </div>

                <button
                  onClick={fetchRepos}
                  className="btn-premium px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-semibold text-white flex items-center space-x-3 mx-auto premium-shadow-lg min-h-[44px]"> 
                       {isFetching? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          <span>Fetching...</span>
                        </>
                      ) : (
                        <>
                           <Github className="w-5 h-5" />
                  <span className="text-sm sm:text-base">Fetch Repo</span>
                        </>
                      )}
                </button>

                <div className={`mt-6 flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 text-xs sm:text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Secure OAuth 2.0</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Auto-sync repositories</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Real-time updates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Deployments */}
          <div className={`slide-up ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-xl sm:rounded-2xl premium-shadow-lg border overflow-hidden`}>
            <div className={`px-4 sm:px-8 py-4 sm:py-6 ${isDarkMode ? 'border-gray-700' : 'border-gray-100'} border-b`}>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className={`text-lg sm:text-xl font-bold ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Recent Deployments</h2>
                  <p className={`text-xs sm:text-sm mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>Track your latest deployment activity</p>
                </div>
                <button className={`flex items-center space-x-2 px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors min-h-[44px] ${
                  isDarkMode ? 'text-gray-300 hover:text-white hover:bg-gray-700' : 'text-gray-700 hover:text-gray-900 hover:bg-gray-50'
                }`}>
                  <span>View All</span>
                  <MoreHorizontal className="w-4 h-4" />
                </button>
              </div>
            </div>
            
            <div className="overflow-hidden">
              {deployments.map((deployment, index) => (
                <div
                  key={deployment.id}
                  className={`deployment-row px-4 sm:px-8 py-4 sm:py-6 ${isDarkMode ? 'dark' : 'light'} ${
                    index !== deployments.length - 1 ? `${isDarkMode ? 'border-gray-700' : 'border-gray-50'} border-b` : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                      <div className={`flex items-center justify-center w-8 sm:w-10 h-8 sm:h-10 rounded-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'} flex-shrink-0`}>
                        {getStatusIcon(deployment.status)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className={`font-semibold text-sm sm:text-base truncate ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
                          {deployment.repo}
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mt-1 space-y-1 sm:space-y-0">
                          <span className={`text-xs sm:text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{deployment.time}</span>
                          <div className="hidden sm:flex items-center space-x-4">
                            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>•</span>
                            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{deployment.commits} commits</span>
                            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>•</span>
                            <span className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>{deployment.duration}</span>
                          </div>
                          <div className="sm:hidden">
                            <span className={`text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                              {deployment.commits} commits • {deployment.duration}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4 flex-shrink-0">
                      <span className={getStatusBadge(deployment.status)}>
                        {deployment.status}
                      </span>
                      <span className={`inline-flex items-center px-2 sm:px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        isDarkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-800'
                      }`}>
                        {deployment.env}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <div className={`mobile-bottom-nav fixed bottom-0 left-0 right-0 ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-t px-4 py-2 md:hidden z-40`}>
        <div className="flex items-center justify-around">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-colors min-h-[44px] min-w-[44px] ${
                activeNav === item.id
                  ? `${isDarkMode ? 'text-cyan-400 bg-cyan-500/10' : 'text-cyan-600 bg-cyan-50'}`
                  : `${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`
              }`}
            >
              <item.mobileIcon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}