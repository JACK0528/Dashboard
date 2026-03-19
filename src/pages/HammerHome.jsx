import React from 'react';
import { Brain, Shield, Zap, Target, BarChart3, Users, CheckCircle } from 'lucide-react';

const HammerHome = () => {
  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Hero Section */}
      <div>
        <div className="relative py-4">
          <div className="text-center">
            <div className="flex justify-center mb-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 leading-none">
              HAMMER
            </h1>
            <p className="text-base md:text-lg text-gray-300 mb-2 max-w-2xl mx-auto leading-none">
              Multimodal Disinformation Detection System
            </p>
            <p className="text-sm text-gray-400 mb-4 max-w-3xl mx-auto leading-none">
              Advanced machine learning framework for detecting and analyzing disinformation across multiple modalities.
            </p>
            
            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
              <div className="glass-card p-3 text-center">
                <div className="w-8 h-8 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Target className="w-4 h-4 text-blue-400" />
                </div>
                <div className="text-base font-bold text-white mb-0 leading-none">95%+</div>
                <div className="text-[11px] text-gray-400 leading-none">Accuracy</div>
              </div>
              <div className="glass-card p-3 text-center">
                <div className="w-8 h-8 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <BarChart3 className="w-4 h-4 text-purple-400" />
                </div>
                <div className="text-base font-bold text-white mb-0 leading-none">10K+</div>
                <div className="text-[11px] text-gray-400 leading-none">Samples</div>
              </div>
              <div className="glass-card p-3 text-center">
                <div className="w-8 h-8 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Zap className="w-4 h-4 text-green-400" />
                </div>
                <div className="text-base font-bold text-white mb-0 leading-none">Real-time</div>
                <div className="text-[11px] text-gray-400 leading-none">Processing</div>
              </div>
              <div className="glass-card p-3 text-center">
                <div className="w-8 h-8 bg-orange-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                  <Users className="w-4 h-4 text-orange-400" />
                </div>
                <div className="text-base font-bold text-white mb-0 leading-none">Multi-modal</div>
                <div className="text-[11px] text-gray-400 leading-none">Analysis</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Core Features */}
      <div>
        <div>
          <div className="text-center mb-3">
            <h2 className="text-2xl font-bold text-white mb-2 leading-none">Core Features</h2>
            <p className="text-sm text-gray-300 max-w-2xl mx-auto leading-none">
              Advanced multimodal analysis with real-time processing capabilities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <div className="glass-card p-3 text-center">
              <div className="w-9 h-9 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-bold text-white mb-1 leading-none">Neural Architecture</h3>
              <p className="text-gray-300 text-[11px] leading-none">
                Advanced transformer-based models with attention mechanisms for sophisticated pattern recognition.
              </p>
            </div>

            <div className="glass-card p-3 text-center">
              <div className="w-9 h-9 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-bold text-white mb-1 leading-none">Real-time Processing</h3>
              <p className="text-gray-300 text-[11px] leading-none">
                Optimized pipeline designed for high-speed analysis with minimal computational overhead.
              </p>
            </div>

            <div className="glass-card p-3 text-center">
              <div className="w-9 h-9 bg-gradient-to-r from-green-500 to-emerald-500 rounded-xl flex items-center justify-center mx-auto mb-2">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-base font-bold text-white mb-1 leading-none">Robust Detection</h3>
              <p className="text-gray-300 text-[11px] leading-none">
                Comprehensive framework that identifies subtle manipulation patterns across content types.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Features List */}
      <div>
        <div>
          <div className="text-center mb-2">
            <h2 className="text-2xl font-bold text-white mb-1 leading-none">Key Capabilities</h2>
          </div>
          
          <div className="glass-card p-3">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-1.5">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4.5 h-4.5 text-green-400" />
                <span className="text-gray-300 text-xs">Multi-modal content analysis</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4.5 h-4.5 text-green-400" />
                <span className="text-gray-300 text-xs">Cross-platform compatibility</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4.5 h-4.5 text-green-400" />
                <span className="text-gray-300 text-xs">Scalable architecture</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4.5 h-4.5 text-green-400" />
                <span className="text-gray-300 text-xs">High accuracy detection</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4.5 h-4.5 text-green-400" />
                <span className="text-gray-300 text-xs">Real-time processing</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-4.5 h-4.5 text-green-400" />
                <span className="text-gray-300 text-xs">Explainable AI outputs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default HammerHome;
