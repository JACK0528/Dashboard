import React from 'react';
import { BarChart3, Target, CheckCircle, TrendingUp, Award, Lightbulb, ArrowRight } from 'lucide-react';

const SGSResults = ({ onNavigate }) => {
  const handleNavigateToHome = () => {
    if (onNavigate) {
      onNavigate('home');
    }
  };

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="relative">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-white mb-2">SGS Results</h1>
            <p className="text-base text-gray-300 max-w-3xl mx-auto leading-tight">
              Performance Evaluation and Key Contributions
            </p>
          </div>
          
          {/* Navigation Button - Top Right */}
          <button
            onClick={handleNavigateToHome}
            className="absolute top-0 right-0 inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105"
          >
            <span>Home</span>
            <ArrowRight className="ml-2" size={14} />
          </button>
        </div>

        {/* Performance Metrics */}
        <div className="glass-card p-4 mb-4">
          <h2 className="text-lg font-bold text-white mb-3 flex items-center">
            <BarChart3 className="mr-3 text-green-400" size={16} />
            Performance Results
          </h2>
          
          <div className="grid md:grid-cols-3 gap-3 mb-4">
            <div className="bg-green-500/10 border border-green-400/30 rounded-lg p-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                  <TrendingUp size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-green-300">94.3%</h3>
                  <p className="text-gray-300 text-xs">Accuracy</p>
                </div>
              </div>
            </div>
            
            <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                  <Target size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-blue-300">0.971</h3>
                  <p className="text-gray-300 text-xs">F1 Score</p>
                </div>
              </div>
            </div>
            
            <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-3">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                  <Award size={16} className="text-white" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-purple-300">5x</h3>
                  <p className="text-gray-300 text-xs">Better than HAMMER</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-gray-300 text-sm leading-relaxed">
            <p>
              Evaluated on an extended DGM4 dataset containing global inconsistencies, SGS achieved 94.3% accuracy and an F1 score of 0.971, far surpassing existing baselines such as OpenCLIP (0.74) and HAMMER (0.19).
            </p>
          </div>
        </div>

        {/* Key Contributions */}
        <div className="glass-card p-4 mb-4">
          <h2 className="text-lg font-bold text-white mb-3 flex items-center">
            <CheckCircle className="mr-3 text-blue-400" size={16} />
            Key Contributions
          </h2>
          
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                  <Lightbulb size={16} className="text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">Region-Aware Reasoning</h3>
              </div>
              <p className="text-gray-300 text-sm leading-tight">
                Introduces region-aware scene reasoning for global inconsistency detection.
              </p>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                  <CheckCircle size={16} className="text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">Plug-and-Play</h3>
              </div>
              <p className="text-gray-300 text-sm leading-tight">
                Functions without retraining, serving as a plug-and-play extension.
              </p>
            </div>
            
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                  <TrendingUp size={16} className="text-white" />
                </div>
                <h3 className="text-base font-semibold text-white">Efficient Detection</h3>
              </div>
              <p className="text-gray-300 text-sm leading-tight">
                Improves detection of complex, real-world manipulations with minimal computational cost.
              </p>
            </div>
          </div>
        </div>

        {/* Conclusion */}
        <div className="glass-card p-4 mb-4">
          <h2 className="text-lg font-bold text-white mb-3 flex items-center">
            <Target className="mr-3 text-purple-400" size={16} />
            Conclusion
          </h2>
          
          <div className="text-gray-300 text-sm leading-relaxed">
            <p>
              SGS adds semantic awareness to multimodal forgery detection by assessing the relationship between subjects and their context. It closes a crucial gap in current systems, enabling reliable detection of globally inconsistent or contextually implausible media.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SGSResults;
