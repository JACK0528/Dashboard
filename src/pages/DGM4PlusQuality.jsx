import React from 'react';
import { CheckCircle, BarChart3, ArrowRight } from 'lucide-react';
import datasetTypesImage from '../assets/images/dataset-types.png';

const DGM4PlusQuality = ({ onNavigate }) => {
  const handleNavigateToSGSOverview = () => {
    if (onNavigate) {
      onNavigate('sgs-overview');
    }
  };

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="relative">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-white mb-2">Dataset Quality</h1>
            <p className="text-base text-gray-300 max-w-3xl mx-auto leading-tight">
              Ensuring Dataset Quality Through Rigorous Quality Control Measures
            </p>
          </div>
          
          {/* Navigation Button - Top Right */}
          <button
            onClick={handleNavigateToSGSOverview}
            className="absolute top-0 right-0 inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105"
          >
            <span>SGS</span>
            <ArrowRight className="ml-2" size={14} />
          </button>
        </div>

        {/* Main Content */}
        <div className="glass-card p-4 mb-2">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <CheckCircle className="mr-2 text-green-400" size={16} />
            Ensuring Dataset Quality
          </h2>
          
          <div className="text-gray-300 text-sm mb-3 leading-tight">
            <p>
              Measures such as deduplication and OCR text cleaning ensure the dataset is free from duplicates and remains accurate.
            </p>
          </div>

          {/* Figure */}
          <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-2">
              <h4 className="text-base font-semibold text-white mb-1">Figure: Dataset Category Distribution</h4>
              <p className="text-xs text-gray-400 leading-tight">Distribution and comparison of dataset categories</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={datasetTypesImage} 
                alt="Dataset Category Distribution"
                className="max-w-xl h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DGM4PlusQuality;
