import React, { useState } from 'react';
import { 
  Github, ExternalLink, Brain, Play, BarChart3, FileText, Lightbulb,
  Search, Database, TrendingUp, ArrowRight, Network, Cpu, Eye, Target, Zap, Code,
  BookOpen, Image, AlertTriangle, CheckCircle, Users, Home as HomeIcon
} from 'lucide-react';
import Home from '../pages/Home';
import uqLogo from '../assets/images/UQlogo.png';

const Layout = ({ children }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [lastDgm4Tab, setLastDgm4Tab] = useState('dgm4-home');
  const [lastSgsTab, setLastSgsTab] = useState('hammer-algorithm');
  const [lastHammerTab, setLastHammerTab] = useState('model-overview');

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab.startsWith('dgm4-') || tab.startsWith('dgm4plus-')) setLastDgm4Tab(tab);
    if (tab.startsWith('sgs-') || ['hammer-algorithm','hammer-architecture','hammer-training','hammer-mathematics','hammer-performance','hammer-implementation','hammer-research'].includes(tab)) setLastSgsTab(tab);
    if (tab === 'hammer-home' || tab === 'demo' || tab === 'method-improvements' || tab === 'method-improvements-1' || tab === 'method-improvements-2' || tab === 'reverse-image-search' || tab === 'foreground-background-consistency' || tab.startsWith('model-') || tab.startsWith('architecture-') || tab.startsWith('results-')) setLastHammerTab(tab);
  };

  const sgsTabIds = ['hammer-algorithm','hammer-architecture','hammer-training','hammer-mathematics','hammer-performance','hammer-implementation','hammer-research'];
  const isSgsActive = activeTab.startsWith('sgs-') || sgsTabIds.includes(activeTab);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden flex flex-col">
      {/* Main area: sidebar + content, reserve space for footer */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
      {/* Integrated Sidebar - Header + Button Grid (keeps clear of footer area) */}
      <div className="w-[28rem] min-w-0 shrink-0 bg-gradient-to-br from-slate-900/50 to-purple-900/30 backdrop-blur-xl flex flex-col min-h-0">
        {/* Integrated Header - top-left content, unified with sidebar background (project name is not clickable) */}
        <div className="px-6 pt-5 pb-2">
          <div className="flex items-center space-x-4 mb-2 cursor-default">
            <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-2xl">H</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">HAMMER++</h1>
              <p className="text-sm text-gray-300">Multimodal Detection System</p>
            </div>
          </div>
          
          <a
            href="https://github.com/Gaganx0/HAMMER"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 mt-1 px-3 py-1.5 rounded-lg border border-white/20 bg-white/5 text-gray-200 hover:bg-white/10 hover:border-violet-400/60 hover:text-white hover:shadow-lg hover:shadow-violet-500/30 transition-colors duration-300 text-xs cursor-pointer"
          >
            <Github size={14} />
            <ExternalLink size={10} />
            <span className="font-medium tracking-wide">GitHub Repository</span>
          </a>
        </div>
        
        {/* Navigation Buttons */}
        <div className="flex-1 px-6 pt-3 pb-4 overflow-y-auto" style={{scrollbarWidth: 'thin', scrollbarColor: '#4B5563 #1F2937'}}>
          <div className="space-y-4">
            {/* Home - emphasized at the top, half width centered, same height as menu buttons */}
            <div className="mt-0 mb-4 flex flex-col items-center">
              <h3 className="text-xs font-semibold text-violet-300/90 uppercase tracking-wider mb-2 w-full"> </h3>
              <button 
                onClick={() => handleTabChange('home')}
                className={`w-1/2 inline-flex items-center justify-center space-x-3 px-4 py-3 transition-all duration-300 rounded-xl border-2 backdrop-blur-sm ${
                  activeTab === 'home'
                    ? 'bg-gradient-to-r from-violet-500/30 via-purple-500/30 to-purple-600/20 border-violet-400/70 shadow-xl shadow-purple-500/40 ring-2 ring-violet-400/60 scale-[1.02] hover:scale-[1.02]' 
                    : 'bg-white/5 border-violet-400/30 hover:scale-[1.02] hover:bg-violet-500/10 hover:border-violet-400/50 hover:shadow-lg hover:shadow-purple-500/25'
                }`}
              >
                <HomeIcon size={18} className={activeTab === 'home' ? 'text-violet-200' : 'text-violet-400/90'} />
                <span className={`text-base font-semibold ${activeTab === 'home' ? 'text-violet-50' : 'text-gray-300'}`}>Home</span>
              </button>
            </div>

            {/* Menu - same row: DGM4 left, SGS center, HAMMER right */}
            <div className="w-full">
              <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Menu</h3>
              <div className="flex flex-row items-stretch gap-2 w-full">
                <button 
                  onClick={() => handleTabChange(lastDgm4Tab)}
                  className={`flex-1 min-w-0 inline-flex items-center justify-center space-x-2 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab.startsWith('dgm4-') || activeTab.startsWith('dgm4plus-')
                      ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                  <Database size={16} className={(activeTab.startsWith('dgm4-') || activeTab.startsWith('dgm4plus-')) ? 'text-amber-200' : 'text-amber-400'} />
                  <span className={`text-sm font-medium whitespace-nowrap ${(activeTab.startsWith('dgm4-') || activeTab.startsWith('dgm4plus-')) ? 'text-white' : 'text-gray-300'}`}>DGM4++</span>
                </button>
                <button 
                  onClick={() => handleTabChange(lastSgsTab)}
                  className={`flex-1 min-w-0 inline-flex items-center justify-center space-x-2 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    isSgsActive
                      ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                  }`}
                >
                  <Target size={16} className={isSgsActive ? 'text-emerald-200' : 'text-emerald-400'} />
                  <span className={`text-sm font-medium whitespace-nowrap ${isSgsActive ? 'text-white' : 'text-gray-300'}`}>SGS</span>
                </button>
                <button 
                  onClick={() => handleTabChange(lastHammerTab)}
                  className={`flex-1 min-w-0 inline-flex items-center justify-center space-x-2 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'hammer-home' || activeTab === 'demo' || activeTab === 'method-improvements' || activeTab === 'method-improvements-1' || activeTab === 'method-improvements-2' || activeTab === 'reverse-image-search' || activeTab === 'foreground-background-consistency' || activeTab.startsWith('model-') || activeTab.startsWith('architecture-') || activeTab.startsWith('results-')
                      ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                  }`}
                >
                  <BarChart3 size={16} className={`${activeTab === 'hammer-home' || activeTab === 'demo' || activeTab === 'method-improvements' || activeTab === 'method-improvements-1' || activeTab === 'method-improvements-2' || activeTab === 'reverse-image-search' || activeTab === 'foreground-background-consistency' || activeTab.startsWith('model-') || activeTab.startsWith('architecture-') || activeTab.startsWith('results-') ? 'text-blue-200' : 'text-blue-400'}`} />
                  <span className={`text-sm font-medium whitespace-nowrap ${activeTab === 'hammer-home' || activeTab === 'demo' || activeTab === 'method-improvements' || activeTab === 'method-improvements-1' || activeTab === 'method-improvements-2' || activeTab === 'reverse-image-search' || activeTab === 'foreground-background-consistency' || activeTab.startsWith('model-') || activeTab.startsWith('architecture-') || activeTab.startsWith('results-') ? 'text-white' : 'text-gray-300'}`}>HAMMER</span>
                </button>
              </div>
            </div>

            {/* Hammer - Always show when on content-related pages */}
            {(activeTab === 'hammer-home' || activeTab === 'demo' || activeTab === 'method-improvements' || activeTab === 'method-improvements-1' || activeTab === 'method-improvements-2' || activeTab === 'reverse-image-search' || activeTab === 'foreground-background-consistency' || activeTab.startsWith('model-') || activeTab.startsWith('architecture-') || activeTab.startsWith('results-')) && (
              <div className="space-y-2 px-2">
                <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2"> </h3>
                <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                  <button 
                    onClick={() => handleTabChange('model-overview')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'model-overview' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <HomeIcon size={16} className={`${activeTab === 'model-overview' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'model-overview' ? 'text-white' : 'text-gray-300'}`}>Background</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('model-technical')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'model-technical' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <Brain size={16} className={`${activeTab === 'model-technical' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'model-technical' ? 'text-white' : 'text-gray-300'}`}>Model</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('method-improvements-1')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'method-improvements-1'
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <Lightbulb size={16} className={`${activeTab === 'method-improvements-1' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'method-improvements-1' ? 'text-white' : 'text-gray-300'}`}>Methods Part 1</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('reverse-image-search')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'reverse-image-search'
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <Search size={16} className={`${activeTab === 'reverse-image-search' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'reverse-image-search' ? 'text-white' : 'text-gray-300'}`}>Methods Part 2</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('foreground-background-consistency')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'foreground-background-consistency'
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <Target size={16} className={`${activeTab === 'foreground-background-consistency' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'foreground-background-consistency' ? 'text-white' : 'text-gray-300'}`}>Methods Part 3</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('architecture-flow')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'architecture-flow' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <ArrowRight size={16} className={`${activeTab === 'architecture-flow' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'architecture-flow' ? 'text-white' : 'text-gray-300'}`}>Architecture</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('architecture-components')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'architecture-components' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <Network size={16} className={`${activeTab === 'architecture-components' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'architecture-components' ? 'text-white' : 'text-gray-300'}`}>Components</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('architecture-implementation')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'architecture-implementation' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <Cpu size={16} className={`${activeTab === 'architecture-implementation' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'architecture-implementation' ? 'text-white' : 'text-gray-300'}`}>Implementation</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('results-performance')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'results-performance' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <BarChart3 size={16} className={`${activeTab === 'results-performance' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'results-performance' ? 'text-white' : 'text-gray-300'}`}>Results</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('results-experiments')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'results-experiments' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <Eye size={16} className={`${activeTab === 'results-experiments' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'results-experiments' ? 'text-white' : 'text-gray-300'}`}>Experiments</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('results-analysis')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'results-analysis' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <CheckCircle size={16} className={`${activeTab === 'results-analysis' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'results-analysis' ? 'text-white' : 'text-gray-300'}`}>Analysis</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('model-findings')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'model-findings' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <TrendingUp size={16} className={`${activeTab === 'model-findings' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'model-findings' ? 'text-white' : 'text-gray-300'}`}>Findings</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('demo')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'demo' 
                        ? 'bg-gradient-to-r from-blue-500/30 to-blue-600/20 border-blue-400/60 shadow-lg shadow-blue-400/30 ring-2 ring-blue-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20'
                    }`}
                  >
                    <Play size={16} className={`${activeTab === 'demo' ? 'text-blue-200' : 'text-blue-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'demo' ? 'text-white' : 'text-gray-300'}`}>Demo</span>
                  </button>
                  
                  <button 
                    onClick={() => window.open('/GagandeepSinghThesisPaper.pdf', '_blank')}
                        className="inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-blue-400/40 hover:shadow-lg hover:shadow-blue-400/20 backdrop-blur-sm"
                      >
                        <FileText size={16} className="text-blue-400" />
                        <span className="text-sm text-gray-300 font-medium">HAMMER Paper</span>
                      </button>
                </div>
              </div>
            )}

            {/* When on Home, show UQ logo centered in the submenu area */}
            {activeTab === 'home' && (
              <div className="flex items-center justify-center px-4 pt-10 pb-2">
                <img
                  src={uqLogo}
                  alt="The University of Queensland"
                  className="max-h-[360px] w-auto object-contain"
                />
              </div>
            )}
            
            {/* DGM4++ & SGS submenus - show only in DGM4++/SGS sections, not on Home/HAMMER */}
            {(activeTab !== 'hammer-home') && (activeTab !== 'home') && (activeTab.startsWith('dgm4-') || activeTab.startsWith('dgm4plus-') || activeTab.startsWith('sgs-') || ['hammer-algorithm','hammer-architecture','hammer-training','hammer-mathematics','hammer-performance','hammer-implementation','hammer-research'].includes(activeTab)) && (
              <div className="space-y-2">
                
                {/* DGM4++ Section - only when on DGM4++ */}
                {(activeTab.startsWith('dgm4-') || activeTab.startsWith('dgm4plus-')) && (
                <div className="space-y-2 mb-4 px-2">
                  <h4
                    className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2"
                    title="DGM4++"
                  >
                    {" "}
                  </h4>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                
                <button 
                  onClick={() => handleTabChange('dgm4-home')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4-home' 
                        ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                    <HomeIcon size={16} className={`${activeTab === 'dgm4-home' ? 'text-amber-200' : 'text-amber-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'dgm4-home' ? 'text-white' : 'text-gray-300'}`}>Background</span>
            </button>
            
                <button 
                  onClick={() => handleTabChange('dgm4-samples')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4-samples' 
                        ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                    <Image size={16} className={`${activeTab === 'dgm4-samples' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4-samples' ? 'text-white' : 'text-gray-300'}`}>Samples</span>
            </button>
                
                <button 
                  onClick={() => handleTabChange('dgm4-statistics')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4-statistics' 
                        ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                    <BarChart3 size={16} className={`${activeTab === 'dgm4-statistics' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4-statistics' ? 'text-white' : 'text-gray-300'}`}>Statistics</span>
            </button>
                
                <button 
                  onClick={() => handleTabChange('dgm4-usage')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4-usage' 
                        ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                    <BookOpen size={16} className={`${activeTab === 'dgm4-usage' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4-usage' ? 'text-white' : 'text-gray-300'}`}>Usage</span>
            </button>
            
                <button 
                  onClick={() => handleTabChange('dgm4-manipulation-types-1')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4-manipulation-types-1' 
                        ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                    <AlertTriangle size={16} className={`${activeTab === 'dgm4-manipulation-types-1' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4-manipulation-types-1' ? 'text-white' : 'text-gray-300'}`}>Manipulation 1</span>
                </button>
                
                <button 
                  onClick={() => handleTabChange('dgm4-manipulation-types-2')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4-manipulation-types-2' 
                        ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                    <Eye size={16} className={`${activeTab === 'dgm4-manipulation-types-2' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4-manipulation-types-2' ? 'text-white' : 'text-gray-300'}`}>Manipulation 2</span>
                </button>
                
                <button 
                  onClick={() => handleTabChange('dgm4-quality-metrics')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4-quality-metrics' 
                        ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                    <CheckCircle size={16} className={`${activeTab === 'dgm4-quality-metrics' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4-quality-metrics' ? 'text-white' : 'text-gray-300'}`}>Quality Metrics</span>
            </button>
                
                <button 
                  onClick={() => handleTabChange('dgm4-demographics')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4-demographics' 
                        ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                    <Users size={16} className={`${activeTab === 'dgm4-demographics' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4-demographics' ? 'text-white' : 'text-gray-300'}`}>Demographics</span>
            </button>
                
                
                <button 
                  onClick={() => handleTabChange('dgm4plus-global-scene')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4plus-global-scene' 
                      ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                  <Target size={16} className={`${activeTab === 'dgm4plus-global-scene' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4plus-global-scene' ? 'text-white' : 'text-gray-300'}`}>DGM4++ Intro 1</span>
                </button>
                
                <button 
                  onClick={() => handleTabChange('dgm4plus-manipulation-types')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4plus-manipulation-types' 
                      ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                  <Zap size={16} className={`${activeTab === 'dgm4plus-manipulation-types' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4plus-manipulation-types' ? 'text-white' : 'text-gray-300'}`}>DGM4++ Intro 2</span>
                </button>
                
                <button 
                  onClick={() => handleTabChange('dgm4plus-quality')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'dgm4plus-quality' 
                      ? 'bg-gradient-to-r from-amber-500/30 to-yellow-500/20 border-amber-400/60 shadow-lg shadow-amber-400/30 ring-2 ring-amber-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20'
                  }`}
                >
                  <TrendingUp size={16} className={`${activeTab === 'dgm4plus-quality' ? 'text-amber-200' : 'text-amber-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'dgm4plus-quality' ? 'text-white' : 'text-gray-300'}`}>DGM4++ Intro 3</span>
            </button>
                
                <button 
                  onClick={() => window.open('/DGM4_extended.pdf', '_blank')}
                    className="inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-amber-400/40 hover:shadow-lg hover:shadow-amber-400/20 backdrop-blur-sm"
                  >
                    <FileText size={16} className="text-amber-400" />
                    <span className="text-sm text-gray-300 font-medium">DGM4++ Paper</span>
                  </button>
                  </div>
                </div>
                )}
                
                {/* SGS Section - only when on SGS */}
                {(activeTab.startsWith('sgs-') || ['hammer-algorithm','hammer-architecture','hammer-training','hammer-mathematics','hammer-performance','hammer-implementation','hammer-research'].includes(activeTab)) && (
                <div className="space-y-2 px-2">
                  <h4
                    className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2"
                    title="SGS"
                  >
                    {" "}
                  </h4>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                  
                  <button 
                    onClick={() => handleTabChange('hammer-algorithm')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'hammer-algorithm' 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                    }`}
                  >
                    <HomeIcon size={16} className={`${activeTab === 'hammer-algorithm' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'hammer-algorithm' ? 'text-white' : 'text-gray-300'}`}>Background</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('hammer-architecture')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'hammer-architecture' 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                    }`}
                  >
                    <Brain size={16} className={`${activeTab === 'hammer-architecture' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'hammer-architecture' ? 'text-white' : 'text-gray-300'}`}>Architecture</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('hammer-training')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'hammer-training' 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                    }`}
                  >
                    <TrendingUp size={16} className={`${activeTab === 'hammer-training' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'hammer-training' ? 'text-white' : 'text-gray-300'}`}>Training</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('hammer-mathematics')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'hammer-mathematics' 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                    }`}
                  >
                    <Code size={16} className={`${activeTab === 'hammer-mathematics' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'hammer-mathematics' ? 'text-white' : 'text-gray-300'}`}>Mathematics</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('hammer-performance')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'hammer-performance' 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                    }`}
                  >
                    <Zap size={16} className={`${activeTab === 'hammer-performance' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'hammer-performance' ? 'text-white' : 'text-gray-300'}`}>Performance</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('hammer-implementation')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'hammer-implementation' 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                    }`}
                  >
                    <Cpu size={16} className={`${activeTab === 'hammer-implementation' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'hammer-implementation' ? 'text-white' : 'text-gray-300'}`}>Implementation</span>
                  </button>
                  
                  <button 
                    onClick={() => handleTabChange('sgs-overview')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'sgs-overview' 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                    }`}
                  >
                    <Target size={16} className={`${activeTab === 'sgs-overview' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'sgs-overview' ? 'text-white' : 'text-gray-300'}`}>SGS Intro 1</span>
                  </button>
                
                <button 
                  onClick={() => handleTabChange('sgs-method')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'sgs-method' 
                      ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                  }`}
                >
                  <Lightbulb size={16} className={`${activeTab === 'sgs-method' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'sgs-method' ? 'text-white' : 'text-gray-300'}`}>SGS Intro 2</span>
                </button>
                
                <button 
                  onClick={() => handleTabChange('sgs-integration')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'sgs-integration' 
                      ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                  }`}
                >
                  <CheckCircle size={16} className={`${activeTab === 'sgs-integration' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'sgs-integration' ? 'text-white' : 'text-gray-300'}`}>SGS Intro 3</span>
                </button>
                
                <button 
                  onClick={() => handleTabChange('sgs-results')}
                  className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                    activeTab === 'sgs-results' 
                      ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                      : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                  }`}
                >
                  <BarChart3 size={16} className={`${activeTab === 'sgs-results' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                  <span className={`text-sm font-medium ${activeTab === 'sgs-results' ? 'text-white' : 'text-gray-300'}`}>SGS Intro 4</span>
                </button>
                
                <button 
                    onClick={() => handleTabChange('hammer-research')}
                    className={`inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border backdrop-blur-sm ${
                      activeTab === 'hammer-research' 
                        ? 'bg-gradient-to-r from-emerald-500/30 to-emerald-600/20 border-emerald-400/60 shadow-lg shadow-emerald-400/30 ring-2 ring-emerald-400/50' 
                        : 'bg-white/5 border-white/20 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20'
                    }`}
                  >
                    <BookOpen size={16} className={`${activeTab === 'hammer-research' ? 'text-emerald-200' : 'text-emerald-400'}`} />
                    <span className={`text-sm font-medium ${activeTab === 'hammer-research' ? 'text-white' : 'text-gray-300'}`}>Research</span>
                  </button>
                  
                  <button 
                    onClick={() => window.open('/HAMMER_extended.pdf', '_blank')}
                    className="inline-flex items-center space-x-3 px-4 py-3 transition-all duration-300 hover:scale-105 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-emerald-400/40 hover:shadow-lg hover:shadow-emerald-400/20 backdrop-blur-sm"
                  >
                    <FileText size={16} className="text-emerald-400" />
                    <span className="text-sm text-gray-300 font-medium">SGS Paper</span>
                </button>
                  </div>
                </div>
                )}
              </div>
            )}

          </div>
        </div>
        
        {/* Sidebar Footer - unified with sidebar background, keep a subtle line at bottom */}
        <div className="p-3">
          <div className="text-center">
            <div className="w-full h-1 bg-gradient-to-r from-violet-500/30 to-purple-500/30 rounded-full"></div>
          </div>
        </div>
      </div>
      
      {/* Right Content Area - content window only, no footer */}
      <div className="flex-1 min-h-0 overflow-hidden bg-gradient-to-br from-slate-900/50 to-purple-900/30 flex flex-col">
        <div
          id="content-window"
          className="flex-1 min-h-0 overflow-y-auto rounded-xl shadow-lg bg-white/5 backdrop-blur-sm w-[72rem] max-w-full mx-auto mt-3 mb-3 px-6 pt-3 pb-6 min-h-0"
        >
          <Home activeTab={activeTab} setActiveTab={handleTabChange} />
        </div>
      </div>
      </div>

      {/* Full-width footer - navigation is shifted up to reserve space */}
      <footer className="w-full shrink-0 text-center text-gray-400 py-2 px-4 bg-gradient-to-br from-slate-900/50 to-purple-900/30">
        <div className="max-w-[72rem] mx-auto p-2">
          <p className="text-xs mb-1">HAMMER++ - Multimodal Disinformation Detection</p>
          <p className="text-xs">
            Supervised by Dr. Priyanka Singh and Dr. Xue Li | The University of Queensland | Gagandeep Singh, Xunyu Lai, Samudi Amarasinghe, Ki Fung Wong, Urawee Thani
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
