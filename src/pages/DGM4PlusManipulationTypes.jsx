import React from 'react';
import { Zap, Target, AlertTriangle, ArrowRight } from 'lucide-react';
import HAMMERImage from '../assets/images/HAMMER.png';

const DGM4PlusManipulationTypes = ({ onNavigate }) => {
  const handleNavigateToDatasetQuality = () => {
    if (onNavigate) {
      onNavigate('dgm4plus-quality');
    }
  };

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="relative">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-white mb-2">New Manipulation Types</h1>
            <p className="text-base text-gray-300 max-w-3xl mx-auto leading-tight">
              Three New Manipulation Types for Advanced Scene Analysis
            </p>
          </div>
          
          {/* Navigation Button - Top Right */}
          <button
            onClick={handleNavigateToDatasetQuality}
            className="absolute top-0 right-0 inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105"
          >
            <span>Next</span>
            <ArrowRight className="ml-2" size={14} />
          </button>
        </div>

        {/* Main Content */}
        <div className="glass-card p-4 mb-2">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <Zap className="mr-2 text-yellow-400" size={16} />
            New Manipulation Types
          </h2>
          
          <div className="text-gray-300 text-sm mb-3 leading-tight">
            <p>
              Three new manipulation types have been introduced, requiring models to assess not only local manipulations, like faces or text, but also the overall plausibility of the entire scene.
            </p>
          </div>

          {/* New Manipulation Types */}
          <div className="grid md:grid-cols-3 gap-4 mb-3">
            <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-4">
              <h3 className="text-base font-bold text-blue-300 mb-2">FG-BG</h3>
              <p className="text-gray-300 text-sm mb-2">Foreground-Background Inconsistency</p>
              <p className="text-gray-400 text-xs">Basic global scene manipulation detection</p>
            </div>
            
            <div className="bg-green-500/10 border border-green-400/30 rounded-lg p-4">
              <h3 className="text-base font-bold text-green-300 mb-2">FG-BG+TA</h3>
              <p className="text-gray-300 text-sm mb-2">Foreground-Background + Text Attribute</p>
              <p className="text-gray-400 text-xs">Combined global and text manipulation</p>
            </div>
            
            <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-4">
              <h3 className="text-base font-bold text-purple-300 mb-2">FG-BG+TS</h3>
              <p className="text-gray-300 text-sm mb-2">Foreground-Background + Text Swap</p>
              <p className="text-gray-400 text-xs">Complex multi-modal manipulation</p>
            </div>
          </div>

          {/* Figure */}
          <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-2">
              <h4 className="text-base font-semibold text-white mb-1">Figure: Examples of New Manipulation Types</h4>
              <p className="text-xs text-gray-400 leading-tight">Specific samples of the new types</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={HAMMERImage} 
                alt="Examples of New Manipulation Types"
                className="max-w-3xl h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DGM4PlusManipulationTypes;
