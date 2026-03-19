import React from 'react';
import { TrendingUp, Database, Settings, Target } from 'lucide-react';

const HammerTraining = () => {
  const trainingPhases = [
    {
      phase: "Pre-training",
      description: "Initial model training on large-scale datasets",
      icon: Database,
      details: [
        "Vision Transformer pre-training on ImageNet",
        "BERT pre-training on text corpora",
        "Cross-modal alignment learning",
        "Feature representation learning"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      phase: "Fine-tuning",
      description: "Task-specific training on DGM4 dataset",
      icon: TrendingUp,
      details: [
        "DGM4 dataset (3,000 samples)",
        "Multi-task learning objectives",
        "Cross-modal consistency training",
        "Manipulation detection optimization"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      phase: "Optimization",
      description: "Model optimization and hyperparameter tuning",
      icon: Settings,
      details: [
        "Learning rate scheduling",
        "Gradient clipping and normalization",
        "Data augmentation strategies",
        "Model ensemble techniques"
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  const trainingConfig = [
    { label: "Learning Rate", value: "2e-5", description: "Initial learning rate with warmup" },
    { label: "Batch Size", value: "32", description: "Effective batch size with gradient accumulation" },
    { label: "Epochs", value: "50", description: "Total training epochs" },
    { label: "Warmup Steps", value: "1000", description: "Linear warmup for stable training" }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="flex items-center justify-center mb-2">
          <h1 className="text-2xl font-bold text-white">Training Pipeline</h1>
        </div>
        <p className="text-gray-300 text-base">
          Training methodology and optimization strategies for HAMMER model
        </p>
      </div>

      {/* Training Phases */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {trainingPhases.map((phase, index) => (
          <div key={index} className="glass-card p-6">
            <div className="flex items-center mb-4">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${phase.color} flex items-center justify-center mr-4`}>
                <phase.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{phase.phase}</h3>
                <p className="text-gray-300 text-sm">{phase.description}</p>
              </div>
            </div>
            
            <div className="space-y-2">
              {phase.details.map((detail, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-green-400 mr-2 mt-1">•</span>
                  <span className="text-gray-300 text-sm">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Training Configuration */}
      <div className="glass-card p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Training Configuration</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {trainingConfig.map((config, index) => (
            <div key={index} className="text-center p-4 bg-white/10 rounded-lg border border-white/10">
              <div className="text-2xl font-bold text-blue-400 mb-1">{config.value}</div>
              <div className="text-sm font-semibold text-white mb-1">{config.label}</div>
              <div className="text-xs text-gray-400">{config.description}</div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};

export default HammerTraining;