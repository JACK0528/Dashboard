import React from 'react';
import { Code, Database, Settings, Zap } from 'lucide-react';

const HammerImplementation = () => {
  const implementationSections = [
    {
      icon: Code,
      title: "Core Model Architecture",
      description: "Implementation of HAMMER's neural network components",
      details: [
        "Vision Transformer (DeiT-Base) implementation",
        "BERT text encoder integration",
        "Cross-modal attention mechanisms",
        "Multi-head output layers"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Database,
      title: "Data Processing Pipeline",
      description: "Input preprocessing and feature extraction",
      details: [
        "Image preprocessing and augmentation",
        "Text tokenization and encoding",
        "Feature normalization and scaling",
        "Batch processing optimization"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Settings,
      title: "Training Infrastructure",
      description: "Training setup and optimization",
      details: [
        "Multi-GPU training configuration",
        "Gradient accumulation strategies",
        "Learning rate scheduling",
        "Model checkpointing and recovery"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Zap,
      title: "Deployment & Optimization",
      description: "Production deployment considerations",
      details: [
        "Model quantization and compression",
        "Inference optimization techniques",
        "API endpoint implementation",
        "Scalability and load balancing"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-1.5">
        <div className="flex items-center justify-center mb-1">
          <h1 className="text-xl font-bold text-white">Implementation Details</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Technical implementation aspects of HAMMER model
        </p>
      </div>

      {/* Implementation Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        {implementationSections.map((section, index) => (
          <div key={index} className="glass-card p-2.5">
            <div className="flex items-center mb-1.5">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${section.color} flex items-center justify-center mr-3`}>
                <section.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{section.title}</h3>
                <p className="text-gray-300 text-xs">{section.description}</p>
              </div>
            </div>
            
            <div className="space-y-1">
              {section.details.map((detail, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-blue-400 mr-2 mt-1">•</span>
                  <span className="text-gray-300 text-xs">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Technical Stack */}
      <div className="glass-card p-2.5">
        <h2 className="text-lg font-bold text-white mb-1.5">Technical Stack</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <div className="text-center p-1.5 bg-white/10 rounded-lg border border-white/10">
            <Code className="w-6 h-6 text-blue-400 mx-auto mb-1" />
            <h3 className="text-base font-semibold text-white mb-1">Framework</h3>
            <p className="text-gray-300 text-xs">PyTorch, Transformers, OpenCV</p>
          </div>
          
          <div className="text-center p-1.5 bg-white/10 rounded-lg border border-white/10">
            <Database className="w-6 h-6 text-green-400 mx-auto mb-1" />
            <h3 className="text-base font-semibold text-white mb-1">Data Processing</h3>
            <p className="text-gray-300 text-xs">PIL, NumPy, Pandas</p>
          </div>
          
          <div className="text-center p-1.5 bg-white/10 rounded-lg border border-white/10">
            <Zap className="w-6 h-6 text-purple-400 mx-auto mb-1" />
            <h3 className="text-base font-semibold text-white mb-1">Deployment</h3>
            <p className="text-gray-300 text-xs">FastAPI, Docker, CUDA</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default HammerImplementation;