import React from 'react';
import { ArrowLeft, ArrowRight, Layers, Settings, Brain, Cpu, Workflow, Component, Code } from 'lucide-react';

const ArchitectureFlow = () => {
  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header Section */}
        <div className="text-center mb-3">
          <h1 className="text-xl font-bold text-white mb-2">Technical Architecture</h1>
          <p className="text-gray-300 text-sm leading-relaxed">
            Deep dive into the technical implementation and workflow of HAMMER multimodal disinformation detection system
          </p>
        </div>

        {/* Architecture Overview Card */}
        <section className="glass-card p-3 flex-1 flex flex-col">
          <div className="flex items-center mb-2">
            <h2 className="text-lg font-bold text-white">System Overview</h2>
          </div>
          <p className="text-gray-300 text-sm mb-3 leading-relaxed">
            HAMMER integrates multiple state-of-the-art models including StyleCLIP, HyperStyle, Restormer, Real-ESRGAN, SAM, and CLIP to create a comprehensive multimodal disinformation detection pipeline.
          </p>
          
          <div className="grid md:grid-cols-3 gap-3 mb-3 flex-1">
            <div className="p-3 bg-white/10 rounded-lg border border-white/10 text-center">
              <Workflow className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <h3 className="text-base font-semibold text-white mb-1">System Flow</h3>
              <p className="text-gray-300 text-sm">Complete workflow and processing pipeline</p>
            </div>
            <div className="p-3 bg-white/10 rounded-lg border border-white/10 text-center">
              <Component className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <h3 className="text-base font-semibold text-white mb-1">Core Components</h3>
              <p className="text-gray-300 text-sm">All integrated models and technologies</p>
            </div>
            <div className="p-3 bg-white/10 rounded-lg border border-white/10 text-center">
              <Code className="w-6 h-6 text-purple-400 mx-auto mb-2" />
              <h3 className="text-base font-semibold text-white mb-1">Implementation</h3>
              <p className="text-gray-300 text-sm">Technical details and requirements</p>
            </div>
          </div>
        </section>

        {/* System Architecture Flow */}
        <section className="glass-card p-3 flex-1 flex flex-col">
          <h2 className="text-xl font-bold text-white mb-3 text-center">System Architecture Flow</h2>
          <div className="space-y-2 flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="space-y-2">
                <div className="p-2 rounded-lg bg-white/10 border border-white/10">
                  <div className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">1</span>
                    </div>
                    <div>
                      <strong className="text-blue-300 text-base">Environment Setup</strong>
                      <p className="text-gray-300 mt-1 text-sm leading-relaxed">Install separate Conda environments for conflicting dependencies</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-2 rounded-lg bg-white/10 border border-white/10">
                  <div className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">2</span>
                    </div>
                    <div>
                      <strong className="text-green-300 text-base">Image Processing Pipeline</strong>
                      <p className="text-gray-300 mt-1 text-sm leading-relaxed">HyperStyle → StyleCLIP → Emotion Editing & Face Alignment</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-2 rounded-lg bg-white/10 border border-white/10">
                  <div className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">3</span>
                    </div>
                    <div>
                      <strong className="text-purple-300 text-base">Restoration (Optional)</strong>
                      <p className="text-gray-300 mt-1 text-sm leading-relaxed">Use Restormer and Real-ESRGAN for distorted image preprocessing</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="p-2 rounded-lg bg-white/10 border border-white/10">
                  <div className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">4</span>
                    </div>
                    <div>
                      <strong className="text-orange-300 text-base">FG-BG Separation</strong>
                      <p className="text-gray-300 mt-1 text-sm leading-relaxed">SAM + Coco Torchvision + CLIP for consistency checking</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-2 rounded-lg bg-white/10 border border-white/10">
                  <div className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">5</span>
                    </div>
                    <div>
                      <strong className="text-red-300 text-base">HAMMER Analysis</strong>
                      <p className="text-gray-300 mt-1 text-sm leading-relaxed">Input processed image-text pairs for manipulation detection</p>
                    </div>
                  </div>
                </div>
                
                <div className="p-2 rounded-lg bg-white/10 border border-white/10">
                  <div className="flex items-start space-x-2">
                    <div className="w-4 h-4 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-xs font-bold">6</span>
                    </div>
                    <div>
                      <strong className="text-cyan-300 text-base">Performance Comparison</strong>
                      <p className="text-gray-300 mt-1 text-sm leading-relaxed">Compare original vs processed pairs for detection accuracy</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ArchitectureFlow;
