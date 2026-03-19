import React from 'react';
import { 
  Brain, 
  Zap, 
  Settings, 
  Shield, 
  ArrowLeft, 
  ArrowRight,
  Image,
  Layers
} from 'lucide-react';

const ArchitectureImplementation = () => {
  const workflow = [
    {
      step: 1,
      title: 'Setup & Installation',
      description: 'Install HAMMER, DGM4, StyleCLIP, HyperStyle, Restormer, Real-ESRGAN, SAM, and CLIP',
      icon: Image
    },
    {
      step: 2,
      title: 'Image Processing',
      description: 'Process photos through HyperStyle (landmarks) and StyleCLIP (facial features)',
      icon: Settings
    },
    {
      step: 3,
      title: 'Emotion Editing',
      description: 'Use edit_latents_per_emotion.py to flip emotions in StyleCLIP folder',
      icon: Brain
    },
    {
      step: 4,
      title: 'Face Realignment',
      description: 'Run align_faces.py to realign processed faces',
      icon: Layers
    },
    {
      step: 5,
      title: 'HAMMER Analysis',
      description: 'Input to HAMMER model for detection',
      icon: Shield
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header Section */}
      <div className="text-center mb-1">
        <div className="flex items-center justify-center mb-0.5">
          <h1 className="text-xl font-bold text-white">Technical Implementation</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Technical implementation details, requirements, and workflow
        </p>
      </div>

      {/* Technical Implementation Details */}
      <section className="glass-card p-3">
        <h2 className="text-base font-bold text-white mb-3 text-center">Technical Implementation Details</h2>
        
        <div className="space-y-3 mb-3">
          {/* HAMMER Core Architecture */}
          <div className="p-3 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
              HAMMER Core Architecture
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-start">
                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Vision Transformer:</strong> DeiT-Base with 12 layers, 768 embedding dimensions
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>BERT Encoder:</strong> Token classification with label smoothing
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Cross-Modal Fusion:</strong> Hierarchical attention mechanism
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Multi-Head Output:</strong> ITM, bbox, and multi-class heads
                </div>
              </div>
            </div>
          </div>

          {/* System Requirements */}
          <div className="p-3 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
              <Settings className="w-4 h-4 text-purple-400 mr-2" />
              System Requirements
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-start">
                <span className="w-1 h-1 bg-purple-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Hardware:</strong> GPU with 8GB+ VRAM recommended
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-purple-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Software:</strong> Python 3.8+, PyTorch 1.9+, CUDA 11.0+
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-purple-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Memory:</strong> 16GB+ RAM for optimal performance
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-purple-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Storage:</strong> 50GB+ for models and datasets
                </div>
              </div>
            </div>
          </div>

          {/* Security & Privacy */}
          <div className="p-3 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
              <Shield className="w-4 h-4 text-orange-400 mr-2" />
              Security & Privacy
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-start">
                <span className="w-1 h-1 bg-orange-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Local Processing:</strong> All analysis performed locally
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-orange-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Data Privacy:</strong> No data sent to external servers
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-orange-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Secure API:</strong> RESTful API with input validation
                </div>
              </div>
              <div className="flex items-start">
                <span className="w-1 h-1 bg-orange-400 rounded-full mt-1.5 mr-2"></span>
                <div className="text-gray-300 text-sm">
                  <strong>Audit Trail:</strong> Complete logging of all operations
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Workflow Diagram */}
        <div className="p-3 rounded-lg bg-white/10 border border-white/10">
          <h3 className="text-sm font-semibold text-white mb-2 text-center">Complete Workflow</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-2 items-stretch">
            {workflow.map((step, index) => (
              <div key={step.step} className="relative">
                <div className="p-2 rounded-lg bg-white/10 border border-white/10 text-center h-full flex flex-col justify-between">
                  <div>
                    <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-1">
                      <step.icon className="w-3 h-3 text-white" />
                    </div>
                    <h4 className="text-white font-semibold mb-0.5 text-xs">Step {step.step}</h4>
                    <h5 className="text-blue-300 font-medium mb-1 text-xs">{step.title}</h5>
                  </div>
                  <p className="text-gray-300 text-xs leading-tight break-words">{step.description}</p>
                </div>
                {index < workflow.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-1 transform -translate-y-1/2">
                    <ArrowRight className="w-3 h-3 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      </div>
    </div>
  );
};

export default ArchitectureImplementation;
