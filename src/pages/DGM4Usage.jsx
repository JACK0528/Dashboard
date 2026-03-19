import React from 'react';
import { BookOpen, Code, Settings, Download } from 'lucide-react';

const DGM4Usage = () => {
  const usageSteps = [
    {
      step: "1",
      title: "Dataset Download",
      description: "Download the DGM4 dataset and metadata",
      icon: Download,
      details: [
        "Download dataset from official repository",
        "Extract image and text files",
        "Load metadata and annotations",
        "Verify dataset integrity"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      step: "2",
      title: "Environment Setup",
      description: "Set up the development environment",
      icon: Settings,
      details: [
        "Install required dependencies",
        "Configure data paths",
        "Set up GPU environment",
        "Initialize model weights"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      step: "3",
      title: "Model Training",
      description: "Train HAMMER model on DGM4 dataset",
      icon: Code,
      details: [
        "Configure training parameters",
        "Run training pipeline",
        "Monitor training progress",
        "Save model checkpoints"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      step: "4",
      title: "Evaluation",
      description: "Evaluate model performance",
      icon: BookOpen,
      details: [
        "Run evaluation metrics",
        "Generate performance reports",
        "Compare with baselines",
        "Analyze results"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="text-center mb-1">
          <div className="flex items-center justify-center mb-0">
            <h1 className="text-xl font-bold text-white">DGM4 Usage Guide</h1>
          </div>
          <p className="text-gray-300 text-sm">
            Step-by-step guide for using DGM4 dataset with HAMMER model
          </p>
        </div>

        {/* Usage Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
          {usageSteps.map((step, index) => (
            <div key={index} className="glass-card p-2">
              <div className="flex items-center mb-1">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${step.color} flex items-center justify-center mr-4`}>
                  <step.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-0">Step {step.step}: {step.title}</h3>
                </div>
              </div>
              
              <div className="space-y-0.5">
                {step.details.map((detail, idx) => (
                  <div key={idx} className="flex items-start">
                    <span className="text-orange-400 mr-2 mt-1">•</span>
                    <span className="text-gray-300 text-xs">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Resources */}
        <div className="glass-card p-4">
          <h2 className="text-xl font-bold text-white mb-2">Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-2 bg-white/10 rounded-lg border border-white/10">
              <Code className="w-8 h-8 text-blue-400 mx-auto mb-1" />
              <h3 className="text-base font-semibold text-white mb-0.5">Code Repository</h3>
              <p className="text-gray-300 text-xs">GitHub repository with implementation</p>
            </div>
            
            <div className="text-center p-2 bg-white/10 rounded-lg border border-white/10">
              <BookOpen className="w-8 h-8 text-green-400 mx-auto mb-1" />
              <h3 className="text-base font-semibold text-white mb-0.5">Documentation</h3>
              <p className="text-gray-300 text-xs">Comprehensive usage documentation</p>
            </div>
            
            <div className="text-center p-2 bg-white/10 rounded-lg border border-white/10">
              <Download className="w-8 h-8 text-purple-400 mx-auto mb-1" />
              <h3 className="text-base font-semibold text-white mb-0.5">Dataset</h3>
              <p className="text-gray-300 text-xs">DGM4 dataset download links</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DGM4Usage;