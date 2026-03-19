import React from 'react';
import { Target, AlertTriangle, CheckCircle, ArrowRight } from 'lucide-react';
import trumpExample from '../assets/images/trump-example.png';

const SGSOverview = ({ onNavigate }) => {
  const handleNavigateToSGSMethod = () => {
    if (onNavigate) {
      onNavigate('sgs-method');
    }
  };

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="relative">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-white mb-2">SGS Overview</h1>
            <p className="text-base text-gray-300 max-w-3xl mx-auto leading-tight">
              Segmentation-Guided Scoring for Global Inconsistency Detection
            </p>
          </div>
          
          {/* Navigation Button - Top Right */}
          <button
            onClick={handleNavigateToSGSMethod}
            className="absolute top-0 right-0 inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105"
          >
            <span>Next</span>
            <ArrowRight className="ml-2" size={14} />
          </button>
        </div>

        {/* Project Overview Section */}
        <div className="glass-card p-4 mb-2">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <Target className="mr-2 text-indigo-400" size={16} />
            Project Overview
          </h2>
          
          <div className="text-gray-300 text-sm mb-3 leading-relaxed space-y-2">
            <p>
              With the rise of generative models, producing realistic fake media such as manipulated images and text has become easier. Existing systems like HAMMER can detect local manipulations such as face swaps or text edits but often fail to identify global inconsistencies where the subject and background look realistic on their own yet conflict in meaning.
            </p>
            <p>
              To address this limitation, we introduce <span className="text-indigo-300 font-semibold">Segmentation-Guided Scoring (SGS)</span>, a lightweight inference-only module that evaluates scene coherence without retraining. SGS enhances HAMMER by enabling reasoning about the overall plausibility of an image and its accompanying text.
            </p>
          </div>

          {/* Figure 1 */}
          <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-2">
              <h4 className="text-base font-semibold text-white mb-1">Figure 1: Example of HAMMER failure on a foreground–background mismatch</h4>
              <p className="text-xs text-gray-400 leading-tight">The subject and caption align locally, but the overall scene is semantically implausible</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={trumpExample} 
                alt="Example of HAMMER failure on a foreground–background mismatch"
                className="max-w-64 h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SGSOverview;
