import React from 'react';
import { Target, CheckCircle, AlertTriangle, Award } from 'lucide-react';

const DGM4QualityMetrics = () => {
  const qualityMetrics = [
    {
      category: "Image Quality",
      icon: Target,
      metrics: [
        { name: "Resolution", value: "512x512", status: "excellent" },
        { name: "Compression", value: "High Quality", status: "excellent" },
        { name: "Lighting", value: "Consistent", status: "good" },
        { name: "Artifacts", value: "Minimal", status: "excellent" }
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      category: "Annotation Quality",
      icon: CheckCircle,
      metrics: [
        { name: "Accuracy", value: "98.5%", status: "excellent" },
        { name: "Consistency", value: "High", status: "excellent" },
        { name: "Completeness", value: "100%", status: "excellent" },
        { name: "Validation", value: "Multi-stage", status: "excellent" }
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      category: "Dataset Balance",
      icon: Award,
      metrics: [
        { name: "Distribution", value: "Equal", status: "excellent" },
        { name: "Samples per Type", value: "750", status: "excellent" },
        { name: "Diversity", value: "High", status: "excellent" },
        { name: "Representation", value: "Comprehensive", status: "excellent" }
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];


  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-3">
        <div className="flex items-center justify-center mb-2">
          <h1 className="text-3xl font-bold text-white">DGM4 Quality Metrics</h1>
        </div>
        <p className="text-gray-300 text-lg">
          Quality assessment and assurance metrics for DGM4 dataset
        </p>
      </div>

      {/* Quality Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        {qualityMetrics.map((category, index) => (
          <div key={index} className="glass-card p-4">
            <div className="flex items-center mb-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mr-4`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-0">{category.category}</h3>
              </div>
            </div>
            
            <div className="space-y-2">
              {category.metrics.map((metric, idx) => (
                <div key={idx} className="flex justify-between items-center p-2 bg-white/10 rounded-lg">
                  <span className="text-gray-300 text-sm">{metric.name}</span>
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">{metric.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Quality Assurance Process */}
      <div className="glass-card p-4">
        <h2 className="text-2xl font-bold text-white mb-3">Quality Assurance Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3 bg-white/10 rounded-lg border border-white/10">
            <div className="flex items-center mb-2">
              <h3 className="text-lg font-semibold text-white">Validation Steps</h3>
            </div>
            <ul className="space-y-0.5 text-gray-300">
              <li>• Multi-stage annotation review</li>
              <li>• Cross-validation by experts</li>
              <li>• Automated quality checks</li>
              <li>• Statistical consistency analysis</li>
            </ul>
          </div>
          
          <div className="p-3 bg-white/10 rounded-lg border border-white/10">
            <div className="flex items-center mb-2">
              <h3 className="text-lg font-semibold text-white">Quality Standards</h3>
            </div>
            <ul className="space-y-0.5 text-gray-300">
              <li>• High-resolution image standards</li>
              <li>• Consistent annotation format</li>
              <li>• Balanced dataset distribution</li>
              <li>• Comprehensive metadata</li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default DGM4QualityMetrics;