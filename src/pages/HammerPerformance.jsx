import React from 'react';
import { Zap, Target, TrendingUp, Cpu } from 'lucide-react';

const HammerPerformance = () => {
  const performanceMetrics = [
    {
      category: "Detection Accuracy",
      metrics: [
        { name: "Overall Accuracy", value: "89.2%", color: "text-green-400" },
        { name: "Precision", value: "87.8%", color: "text-blue-400" },
        { name: "Recall", value: "88.5%", color: "text-purple-400" },
        { name: "F1-Score", value: "88.9%", color: "text-orange-400" }
      ],
      icon: Target,
      color: "from-green-500 to-emerald-500"
    },
    {
      category: "Computational Performance",
      metrics: [
        { name: "Inference Time", value: "45ms", color: "text-blue-400" },
        { name: "Memory Usage", value: "2.1GB", color: "text-purple-400" },
        { name: "Throughput", value: "22 FPS", color: "text-green-400" },
        { name: "Model Size", value: "340MB", color: "text-orange-400" }
      ],
      icon: Zap,
      color: "from-blue-500 to-cyan-500"
    },
    {
      category: "System Resources",
      metrics: [
        { name: "GPU Memory", value: "3.2GB", color: "text-green-400" },
        { name: "CPU Usage", value: "45%", color: "text-indigo-400" },
        { name: "Power Draw", value: "180W", color: "text-pink-400" }
      ],
      icon: Cpu,
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-2">
        <div className="flex items-center justify-center mb-1">
          <h1 className="text-2xl font-bold text-white">Performance Characteristics</h1>
        </div>
        <p className="text-gray-300 text-base">
          Performance metrics and characteristics of HAMMER model
        </p>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        {performanceMetrics.map((category, index) => (
          <div key={index} className="glass-card p-3">
            <div className="flex items-center mb-2">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mr-4`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{category.category}</h3>
              </div>
            </div>
            
            <div className="space-y-2">
              {category.metrics.map((metric, idx) => (
                <div key={idx} className="flex justify-between items-center p-2 bg-white/10 rounded-lg">
                  <span className="text-gray-300 text-sm">{metric.name}</span>
                  <span className={`text-lg font-bold ${metric.color}`}>{metric.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Performance Summary */}
      <div className="glass-card p-5">
        <h2 className="text-xl font-bold text-white mb-4">Performance Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-4 bg-white/10 rounded-lg border border-white/10">
            <div className="flex items-center mb-3">
              <h3 className="text-lg font-semibold text-white">Strengths</h3>
            </div>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2 mt-1.5 flex-shrink-0"></span>
                <span>High detection accuracy (89.2%)</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2 mt-1.5 flex-shrink-0"></span>
                <span>Real-time inference capability</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2 mt-1.5 flex-shrink-0"></span>
                <span>Efficient memory usage</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-2 mt-1.5 flex-shrink-0"></span>
                <span>Robust cross-modal fusion</span>
              </li>
            </ul>
          </div>
          
          <div className="p-4 bg-white/10 rounded-lg border border-white/10">
            <div className="flex items-center mb-3">
              <h3 className="text-lg font-semibold text-white">Optimization Areas</h3>
            </div>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mr-2 mt-1.5 flex-shrink-0"></span>
                <span>Further model compression</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mr-2 mt-1.5 flex-shrink-0"></span>
                <span>Edge device deployment</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mr-2 mt-1.5 flex-shrink-0"></span>
                <span>Batch processing optimization</span>
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-400 mr-2 mt-1.5 flex-shrink-0"></span>
                <span>Multi-GPU scaling</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default HammerPerformance;