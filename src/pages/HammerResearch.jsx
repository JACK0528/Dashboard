import React from 'react';
import { BookOpen, Lightbulb, TrendingUp, Shield } from 'lucide-react';

const HammerResearch = () => {
  const researchInsights = [
    {
      icon: Lightbulb,
      title: "Multimodal Fusion Innovation",
      description: "Novel hierarchical attention mechanism for cross-modal alignment",
      details: [
        "Hierarchical attention-based architecture",
        "Cross-modal consistency analysis",
        "Multi-scale feature alignment",
        "Adaptive fusion weight learning"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: TrendingUp,
      title: "Key Findings",
      description: "Significant improvements in deepfake detection accuracy",
      details: [
        "89.2% overall detection accuracy",
        "Superior performance on DGM4 dataset",
        "Robust cross-modal consistency analysis",
        "Real-time inference capabilities"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      icon: BookOpen,
      title: "Future Directions",
      description: "Potential research directions and improvements",
      details: [
        "Edge device deployment optimization",
        "Multi-modal video analysis",
        "Adversarial robustness enhancement",
        "Cross-domain generalization"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Shield,
      title: "Research Impact",
      description: "Contributions to the field of multimedia forensics",
      details: [
        "Advancing multimodal deepfake detection",
        "Open-source dataset contribution",
        "Reproducible research framework",
        "Industry application potential"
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
          <h1 className="text-xl font-bold text-white">Research Insights</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Research contributions and insights from HAMMER development
        </p>
      </div>

      {/* Research Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2.5">
        {researchInsights.map((insight, index) => (
          <div key={index} className="glass-card p-2.5">
            <div className="flex items-center mb-1.5">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${insight.color} flex items-center justify-center mr-3`}>
                <insight.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-1">{insight.title}</h3>
                <p className="text-gray-300 text-xs">{insight.description}</p>
              </div>
            </div>
            
            <div className="space-y-1">
              {insight.details.map((detail, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="text-purple-400 mr-2 mt-1">•</span>
                  <span className="text-gray-300 text-xs">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Research Impact */}
      <div className="glass-card p-2.5">
        <h2 className="text-lg font-bold text-white mb-1.5">Research Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          <div className="text-center p-1.5 bg-white/10 rounded-lg border border-white/10">
            <BookOpen className="w-6 h-6 text-blue-400 mx-auto mb-1" />
            <h3 className="text-base font-semibold text-white mb-1">Academic Impact</h3>
            <p className="text-gray-300 text-xs">Advancing multimodal deepfake detection research</p>
          </div>
          
          <div className="text-center p-1.5 bg-white/10 rounded-lg border border-white/10">
            <Shield className="w-6 h-6 text-green-400 mx-auto mb-1" />
            <h3 className="text-base font-semibold text-white mb-1">Industry Applications</h3>
            <p className="text-gray-300 text-xs">Real-world content verification systems</p>
          </div>
          
          <div className="text-center p-1.5 bg-white/10 rounded-lg border border-white/10">
            <TrendingUp className="w-6 h-6 text-purple-400 mx-auto mb-1" />
            <h3 className="text-base font-semibold text-white mb-1">Future Research</h3>
            <p className="text-gray-300 text-xs">Foundation for advanced detection methods</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default HammerResearch;