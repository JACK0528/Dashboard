import React from 'react';
import { 
  Zap, 
  Target, 
  Eye, 
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

const ResultsAnalysis = () => {
  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header Section */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-3">
          <h1 className="text-2xl font-bold text-white">Performance Analysis</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Real-time performance analysis and key findings
        </p>
      </div>

      {/* Real-time Performance */}
      <section className="glass-card p-6">
        <h2 className="text-lg font-bold text-white mb-6 text-center">Real-time Performance Analysis</h2>
        <div className="grid md:grid-cols-3 gap-5">
          <div className="p-5 rounded-lg bg-white/10 border border-white/10 text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Zap className="w-6 h-6 text-green-400" />
            </div>
            <h3 className="text-sm font-semibold text-white mb-2">Average Response Time</h3>
            <div className="text-xl font-bold text-green-400 mb-2">1.8s</div>
            <p className="text-gray-300 text-xs">Per image-text pair analysis</p>
          </div>
          
          <div className="p-5 rounded-lg bg-white/10 border border-white/10 text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Target className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-sm font-semibold text-white mb-2">Throughput</h3>
            <div className="text-xl font-bold text-blue-400 mb-2">33</div>
            <p className="text-gray-300 text-xs">Samples per minute</p>
          </div>
          
          <div className="p-5 rounded-lg bg-white/10 border border-white/10 text-center">
            <div className="w-12 h-12 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
              <Eye className="w-6 h-6 text-purple-400" />
            </div>
            <h3 className="text-sm font-semibold text-white mb-2">Memory Usage</h3>
            <div className="text-xl font-bold text-purple-400 mb-2">6.2GB</div>
            <p className="text-gray-300 text-xs">Peak GPU memory consumption</p>
          </div>
        </div>
      </section>

      {/* Key Findings & Technical Contributions */}
      <section>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-5">Key Findings</h3>
            <ul className="space-y-4 text-gray-300 text-xs">
              <li className="flex items-start">
                <span className="w-1 h-1 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                <div>
                  <strong>Multimodal Superiority:</strong> Image+text fusion outperforms single-modality by 8.3%
                </div>
              </li>
              <li className="flex items-start">
                <span className="w-1 h-1 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                <div>
                  <strong>Emotion Detection:</strong> FA+TA combinations achieve highest accuracy (96.1%)
                </div>
              </li>
              <li className="flex items-start">
                <span className="w-1 h-1 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                <div>
                  <strong>Enhancement Impact:</strong> Each method improvement adds 1.5-2.3% accuracy
                </div>
              </li>
              <li className="flex items-start">
                <span className="w-1 h-1 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                <div>
                  <strong>Robustness:</strong> System maintains 91%+ accuracy across diverse attack types
                </div>
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-5">Technical Contributions</h3>
            <ul className="space-y-4 text-gray-300 text-xs">
              <li className="flex items-start">
                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                <div>
                  <strong>Hierarchical Attention:</strong> Multi-level cross-modal reasoning mechanism
                </div>
              </li>
              <li className="flex items-start">
                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                <div>
                  <strong>Integrated Pipeline:</strong> Seamless integration of 8+ state-of-the-art models
                </div>
              </li>
              <li className="flex items-start">
                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                <div>
                  <strong>Explainable AI:</strong> Detailed manipulation localization and confidence scoring
                </div>
              </li>
              <li className="flex items-start">
                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                <div>
                  <strong>Production Ready:</strong> Complete web interface with real-time analysis
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      </div>
    </div>
  );
};

export default ResultsAnalysis;
