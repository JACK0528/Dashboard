import React from 'react';
import { Target, Eye, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import datasetTypesExamples from '../assets/images/dataset-types-examples.png';

const DGM4PlusGlobalScene = ({ onNavigate }) => {
  const handleNavigateToManipulationTypes = () => {
    if (onNavigate) {
      onNavigate('dgm4plus-manipulation-types');
    }
  };

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="relative">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-white mb-2">Global Scene Inconsistencies</h1>
            <p className="text-base text-gray-300 max-w-3xl mx-auto leading-tight">
              Introduction of Global Scene Inconsistencies for Advanced Manipulation Detection
            </p>
          </div>
          
          {/* Navigation Button - Top Right */}
          <button
            onClick={handleNavigateToManipulationTypes}
            className="absolute top-0 right-0 inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105"
          >
            <span>Next</span>
            <ArrowRight className="ml-2" size={14} />
          </button>
        </div>

        {/* Main Content */}
        <div className="glass-card p-4 mb-2">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <Target className="mr-2 text-indigo-400" size={16} />
            Introduction of Global Scene Inconsistencies
          </h2>
          
          <div className="text-gray-300 text-sm mb-3 leading-tight">
            <p>
              Samples with foreground-background inconsistencies have been added.
            </p>
          </div>

          {/* Figure Container */}
          <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-2">
              <h4 className="text-base font-semibold text-white mb-1">Figure: Examples of Different Types of Manipulations</h4>
              <p className="text-xs text-gray-400 leading-tight">Manipulation samples where the foreground and background do not match</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={datasetTypesExamples} 
                alt="Examples of Different Types of Manipulations"
                className="max-w-xl h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DGM4PlusGlobalScene;
