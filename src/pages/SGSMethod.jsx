import React from 'react';
import { Zap, Target, AlertTriangle, ArrowRight } from 'lucide-react';
import sgsNoFusion from '../assets/images/sgs-no-fusion.png';

const SGSMethod = ({ onNavigate }) => {
  const handleNavigateToSGSIntegration = () => {
    if (onNavigate) {
      onNavigate('sgs-integration');
    }
  };

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="relative">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-white mb-2">SGS Method</h1>
            <p className="text-base text-gray-300 max-w-3xl mx-auto leading-tight">
              Three-Step Process for Scene Coherence Evaluation
            </p>
          </div>
          
          {/* Navigation Button - Top Right */}
          <button
            onClick={handleNavigateToSGSIntegration}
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
            SGS Method
          </h2>
          
          <div className="text-gray-300 text-sm mb-3 leading-tight">
            <p>
              SGS performs a simple yet effective three-step process:
            </p>
          </div>

          {/* Method Steps */}
          <div className="grid md:grid-cols-3 gap-4 mb-3">
            <div className="bg-blue-500/10 border border-blue-400/30 rounded-lg p-3 hover:bg-blue-500/20 transition-all duration-300">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">1</span>
                </div>
                <h3 className="text-base font-semibold text-blue-300">Segmentation</h3>
              </div>
              <p className="text-gray-300 text-sm leading-tight">Separate the foreground (main subject) and background using SAM or YOLO-seg</p>
            </div>
            
            <div className="bg-green-500/10 border border-green-400/30 rounded-lg p-3 hover:bg-green-500/20 transition-all duration-300">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">2</span>
                </div>
                <h3 className="text-base font-semibold text-green-300">Captioning</h3>
              </div>
              <p className="text-gray-300 text-sm leading-tight">Use BLIP to generate short textual descriptions for each region</p>
            </div>
            
            <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-3 hover:bg-purple-500/20 transition-all duration-300">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                  <span className="text-white font-bold text-sm">3</span>
                </div>
                <h3 className="text-base font-semibold text-purple-300">Scoring</h3>
              </div>
              <p className="text-gray-300 text-sm leading-tight">Compute semantic similarity between captions via MiniLM; a low similarity indicates a foreground–background mismatch</p>
            </div>
          </div>

          {/* Figure 1 */}
          <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-2">
              <h4 className="text-base font-semibold text-white mb-1">Figure 2: SGS Pipeline</h4>
              <p className="text-xs text-gray-400 leading-tight">Each region is captioned and embedded into a semantic space; the cosine similarity reflects scene coherence</p>
            </div>
            <div className="flex justify-center">
                <img 
                  src={sgsNoFusion} 
                  alt="SGS Pipeline"
                  className="max-w-2xl h-auto object-contain rounded-lg shadow-lg"
                />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SGSMethod;
