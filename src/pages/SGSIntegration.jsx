import React from 'react';
import { Target, CheckCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import sgsCases from '../assets/images/sgs-cases.png';

const SGSIntegration = ({ onNavigate }) => {
  const handleNavigateToSGSResults = () => {
    if (onNavigate) {
      onNavigate('sgs-results');
    }
  };

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="relative">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold text-white mb-2">SGS-HAMMER Integration</h1>
            <p className="text-base text-gray-300 max-w-3xl mx-auto leading-tight">
              Enhanced Detection Through Pre-checking and Local Reasoning
            </p>
          </div>
          
          {/* Navigation Button - Top Right */}
          <button
            onClick={handleNavigateToSGSResults}
            className="absolute top-0 right-0 inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 hover:border-white/30 text-white text-sm font-medium rounded-lg transition-all duration-300 hover:scale-105"
          >
            <span>Next</span>
            <ArrowRight className="ml-2" size={14} />
          </button>
        </div>

        {/* Main Content */}
        <div className="glass-card p-4 mb-4">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <Target className="mr-2 text-indigo-400" size={16} />
            Integration with HAMMER
          </h2>
          
           <div className="text-gray-300 text-sm mb-3 leading-tight space-y-2">
             <p>
               •  SGS acts as a pre-checker before HAMMER's local reasoning.
             </p>
             <p>
               •  If the foreground and background are consistent, HAMMER performs detailed manipulation analysis.
             </p>
             <p>
               •  If inconsistent, the input is flagged as suspicious.
             </p>
             <p>
               •  This combination enhances both efficiency and robustness.
             </p>
           </div>

          {/* Figure 3 */}
          <div className="p-3 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-2">
              <h4 className="text-base font-semibold text-white mb-1">Figure 3: SGS–HAMMER Integration</h4>
              <p className="text-xs text-gray-400 leading-tight">Integration workflow showing pre-checking and local reasoning</p>
            </div>
            <div className="flex justify-center">
               <img 
                 src={sgsCases} 
                 alt="SGS-HAMMER Integration"
                 className="max-w-2xl h-auto object-contain rounded-lg shadow-lg"
               />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SGSIntegration;
