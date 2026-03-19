import React from 'react';
import { Brain, ArrowRight, Code, TrendingUp, Zap, Users, BookOpen, Award, FileText } from 'lucide-react';

const HammerAlgorithm = () => {
  const paperInfo = {
    title: "HAMMER: Hierarchical Attention-based Multimodal DeepFake Detection",
    authors: ["Gagandeep", "Samudi", "Urawee", "Kevin", "Xunyu", "Priyanka", "Xue Li"],
    abstract: "A novel multimodal approach for detecting deepfake content by leveraging hierarchical attention mechanisms and cross-modal fusion techniques.",
    keyContributions: [
      "Hierarchical attention-based architecture for multimodal fusion",
      "Cross-modal consistency analysis for deepfake detection",
      "State-of-the-art performance on DGM4 dataset",
      "Real-time inference capabilities with 89.2% accuracy"
    ]
  };

  const algorithmSections = [
    {
      icon: Brain,
      title: "Architecture",
      description: "Core architecture components and design principles",
      color: "from-blue-500 to-cyan-500",
      route: "hammer-architecture"
    },
    {
      icon: TrendingUp,
      title: "Training",
      description: "Training methodology and optimization strategies",
      color: "from-green-500 to-teal-500",
      route: "hammer-training"
    },
    {
      icon: Code,
      title: "Mathematics",
      description: "Mathematical formulations and principles",
      color: "from-purple-500 to-pink-500",
      route: "hammer-mathematics"
    },
    {
      icon: Zap,
      title: "Performance",
      description: "Performance metrics and characteristics",
      color: "from-orange-500 to-red-500",
      route: "hammer-performance"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Paper Header - text only */}
        <div className="p-3 mb-2">
          <div className="flex items-center justify-center mb-2">
            <div className="text-center">
              <h1 className="text-xl font-bold text-white mb-1">{paperInfo.title}</h1>
              <p className="text-gray-300 text-sm">Authors: {paperInfo.authors.join(", ")}</p>
            </div>
          </div>
          <p className="text-gray-300 text-xs leading-relaxed text-center max-w-6xl mx-auto">
            {paperInfo.abstract}
          </p>
        </div>

        {/* Key Contributions */}
        <div className="glass-card p-3 mb-3 flex-1 flex flex-col">
          <h2 className="text-lg font-bold text-white mb-2">Key Contributions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 flex-1">
            {paperInfo.keyContributions.map((contribution, index) => (
              <div key={index} className="flex items-start p-2 bg-white/10 rounded-lg border border-white/10">
                <Award className="w-4 h-4 text-blue-400 mr-2 mt-1 flex-shrink-0" />
                <p className="text-gray-300 text-xs leading-relaxed">{contribution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Algorithm Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 flex-1">
          {algorithmSections.map((section, index) => (
            <div key={index} className="glass-card p-2 cursor-pointer rounded-lg">
              <div className="flex items-center mb-2">
                <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${section.color} flex items-center justify-center mr-3`}>
                  <section.icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white mb-0.5">{section.title}</h3>
                  <p className="text-gray-300 text-xs">{section.description}</p>
                </div>
              </div>
              <div className="flex items-center text-blue-400 text-xs">
                <span>Explore Details</span>
                <ArrowRight className="w-3 h-3 ml-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Research Impact */}
        <div className="glass-card p-3 flex-1 flex flex-col">
          <h2 className="text-lg font-bold text-white mb-2">Research Impact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 flex-1">
            <div className="text-center p-2 bg-white/10 rounded-lg border border-white/10">
              <Users className="w-6 h-6 text-blue-400 mx-auto mb-1" />
              <h3 className="text-sm font-semibold text-white mb-0.5">Academic Community</h3>
              <p className="text-gray-300 text-xs leading-relaxed">Advancing multimodal deepfake detection research</p>
            </div>
            
            <div className="text-center p-2 bg-white/10 rounded-lg border border-white/10">
              <FileText className="w-6 h-6 text-green-400 mx-auto mb-1" />
              <h3 className="text-sm font-semibold text-white mb-0.5">Industry Applications</h3>
              <p className="text-gray-300 text-xs leading-relaxed">Real-world content verification systems</p>
            </div>
            
            <div className="text-center p-2 bg-white/10 rounded-lg border border-white/10">
              <BookOpen className="w-6 h-6 text-purple-400 mx-auto mb-1" />
              <h3 className="text-sm font-semibold text-white mb-0.5">Future Research</h3>
              <p className="text-gray-300 text-xs leading-relaxed">Foundation for advanced detection methods</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HammerAlgorithm;