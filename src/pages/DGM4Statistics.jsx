import React from 'react';
import { BarChart3, PieChart, TrendingUp, Target } from 'lucide-react';

const DGM4Statistics = () => {
  const statistics = [
    {
      category: "Dataset Distribution",
      icon: PieChart,
      details: [
        "Total samples: 3,000",
        "Face Swap: 750 samples (25%)",
        "Face Attribute: 750 samples (25%)",
        "Expression: 750 samples (25%)",
        "Identity: 750 samples (25%)"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      category: "Quality Metrics",
      icon: Target,
      details: [
        "Average image resolution: 512x512",
        "Text length: 50-200 characters",
        "Annotation accuracy: 98.5%",
        "Quality score: 4.2/5.0"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      category: "Performance Benchmarks",
      icon: BarChart3,
      details: [
        "HAMMER accuracy: 89.2%",
        "Baseline methods: 72-85%",
        "Inference time: 45ms",
        "Memory usage: 2.1GB"
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-3">
        <div className="flex items-center justify-center mb-1">
          <h1 className="text-2xl font-bold text-white">DGM4 Statistics</h1>
        </div>
        <p className="text-gray-300 text-base">
          Statistical analysis and performance metrics for DGM4 dataset
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {statistics.map((stat, index) => (
          <div key={index} className="glass-card p-4">
            <div className="flex items-center mb-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${stat.color} flex items-center justify-center mr-4`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-0.5">{stat.category}</h3>
              </div>
            </div>
            
            <div className="space-y-1">
              {stat.details.map((detail, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-orange-400 mr-2 mt-1">•</span>
                  <span className="text-gray-300 text-sm">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Performance Summary */}
      <div className="glass-card p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Performance Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-4 bg-white/10 rounded-lg border border-white/10">
            <div className="flex items-center mb-3">
              <h3 className="text-lg font-semibold text-white">Strengths</h3>
            </div>
            <ul className="space-y-1 text-gray-300">
              <li>• Balanced dataset distribution</li>
              <li>• High-quality annotations</li>
              <li>• Comprehensive manipulation types</li>
              <li>• Standardized format</li>
            </ul>
          </div>
          
          <div className="p-4 bg-white/10 rounded-lg border border-white/10">
            <div className="flex items-center mb-3">
              <h3 className="text-lg font-semibold text-white">Applications</h3>
            </div>
            <ul className="space-y-1 text-gray-300">
              <li>• Deepfake detection research</li>
              <li>• Multimodal analysis</li>
              <li>• Benchmark evaluation</li>
              <li>• Model training</li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default DGM4Statistics;