import React from 'react';
import { Brain, Database, Layers, Target } from 'lucide-react';

const HammerArchitecture = () => {
  const algorithmComponents = [
    {
      icon: Brain,
      title: "Vision Transformer Architecture",
      description: "DeiT-Base with 12 layers and 768 embedding dimensions",
      details: [
        "Multi-head self-attention mechanism",
        "Positional encoding for spatial relationships",
        "Layer normalization and residual connections",
        "Patch-based image processing (16x16 patches)"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Database,
      title: "BERT Text Encoder",
      description: "Token classification with label smoothing",
      details: [
        "12-layer BERT-base architecture",
        "Token-level attention mechanisms",
        "Label smoothing for robust training",
        "Cross-lingual text understanding"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Layers,
      title: "Cross-Modal Fusion",
      description: "Hierarchical attention mechanism",
      details: [
        "Multi-scale feature alignment",
        "Cross-modal attention layers",
        "Feature-level fusion strategies",
        "Adaptive weight learning"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      icon: Target,
      title: "Multi-Head Output",
      description: "ITM, bbox, and multi-class heads",
      details: [
        "Image-Text Matching (ITM) head",
        "Bounding box regression head",
        "Multi-class classification head",
        "Joint optimization framework"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-1">
        <div className="flex items-center justify-center mb-0.5">
          <h1 className="text-xl font-bold text-white">HAMMER Architecture</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Core architecture components and design principles for multimodal deepfake detection
        </p>
      </div>

      {/* Architecture Components */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
        {algorithmComponents.map((component, index) => (
          <div key={index} className="glass-card p-2">
            <div className="flex items-center mb-1">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${component.color} flex items-center justify-center mr-3`}>
                <component.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-0.5">{component.title}</h3>
                <p className="text-gray-300 text-xs">{component.description}</p>
              </div>
            </div>
            
            <div className="space-y-0.5">
              {component.details.map((detail, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-blue-400 mr-2 mt-1">•</span>
                  <span className="text-gray-300 text-xs">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Architecture Overview */}
      <div className="glass-card p-4">
        <h2 className="text-lg font-bold text-white mb-3">Architecture Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center p-3 bg-white/10 rounded-lg border border-white/10">
            <Brain className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <h3 className="text-base font-semibold text-white mb-1">Input Processing</h3>
            <p className="text-gray-300 text-xs">Multimodal input encoding and preprocessing</p>
          </div>
          
          <div className="text-center p-3 bg-white/10 rounded-lg border border-white/10">
            <Layers className="w-6 h-6 text-green-400 mx-auto mb-2" />
            <h3 className="text-base font-semibold text-white mb-1">Feature Fusion</h3>
            <p className="text-gray-300 text-xs">Hierarchical attention-based fusion</p>
          </div>
          
          <div className="text-center p-3 bg-white/10 rounded-lg border border-white/10">
            <Target className="w-6 h-6 text-purple-400 mx-auto mb-2" />
            <h3 className="text-base font-semibold text-white mb-1">Output Generation</h3>
            <p className="text-gray-300 text-xs">Multi-task prediction heads</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default HammerArchitecture;