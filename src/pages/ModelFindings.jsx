import React from 'react';
import { 
  TrendingUp, 
  ArrowRight, 
  ArrowLeft,
  XCircle, 
  AlertTriangle, 
  Clock,
  Network,
  Zap,
  Monitor,
  BarChart3
} from 'lucide-react';

const ModelFindings = () => {
  const limitations = [
    {
      icon: XCircle,
      title: 'Self-consistent fakes can bypass',
      description: 'Sophisticated manipulations that maintain internal consistency'
    },
    {
      icon: AlertTriangle,
      title: 'No fact-checking ability',
      description: 'Cannot verify factual accuracy of content'
    },
    {
      icon: Clock,
      title: 'High computational cost',
      description: 'Not suitable for real-time social media scanning'
    }
  ];

  const futureDirections = [
    {
      icon: Network,
      title: 'Knowledge Integration',
      description: 'Integrate knowledge graphs and web verification'
    },
    {
      icon: Zap,
      title: 'Real-time Optimization',
      description: 'Optimize for real-time social media scanning'
    },
    {
      icon: Monitor,
      title: 'Multimodal Extension',
      description: 'Extend to video + audio disinformation'
    },
    {
      icon: BarChart3,
      title: 'Visualization Tools',
      description: 'Create user-friendly visualization tools'
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header Section */}
        <div className="text-center mb-3">
          <div className="flex items-center justify-center mb-1">
            <h1 className="text-xl font-bold text-white">Findings & Future</h1>
          </div>
          <p className="text-gray-300 text-sm">
            Research findings, limitations, and future directions for HAMMER
          </p>
        </div>

        {/* Findings Section */}
        <section className="glass-card p-4 flex-1 flex flex-col">
          <div className="flex items-center mb-3">
            <h2 className="text-2xl font-bold text-white">Key Findings</h2>
          </div>
          
          <div className="space-y-3 flex-1">
            <div className="p-3 bg-green-500/20 rounded-xl border border-green-400/30">
              <p className="text-green-100 font-semibold text-lg leading-relaxed">
                Multimodal detection works better than single-modality approaches, achieving superior accuracy through joint analysis of visual and textual information.
              </p>
            </div>
            
            <div className="p-3 bg-blue-500/20 rounded-xl border border-blue-400/30">
              <p className="text-blue-100 font-semibold text-lg leading-relaxed">
                Enhancements significantly improved recognition performance, especially for FA+TA manipulation combinations, demonstrating the effectiveness of our method improvements.
              </p>
            </div>
          </div>
        </section>

        {/* Limitations Section */}
        <section className="glass-card p-3 flex-1 flex flex-col">
          <h2 className="text-lg font-bold text-white mb-2">Current Limitations</h2>
          <div className="grid md:grid-cols-3 gap-2 flex-1">
            {limitations.map((limitation, index) => (
              <div key={index} className="p-2 bg-white/10 rounded-lg border border-white/10">
                <div className="flex items-center mb-1">
                  <limitation.icon className="w-4 h-4 text-red-400 mr-2" />
                  <h4 className="text-sm font-semibold text-white">{limitation.title}</h4>
                </div>
                <p className="text-gray-300 text-xs">{limitation.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Future Directions */}
        <section className="glass-card p-3 flex-1 flex flex-col">
          <div className="flex items-center mb-2">
            <h2 className="text-lg font-bold text-white">Future Directions</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-2 flex-1">
            {futureDirections.map((direction, index) => (
              <div key={index} className="p-2 bg-white/10 rounded-lg border border-white/10">
                <div className="flex items-center mb-1">
                  <direction.icon className="w-4 h-4 text-purple-400 mr-2" />
                  <h3 className="text-sm font-semibold text-white">{direction.title}</h3>
                </div>
                <p className="text-gray-300 text-xs">{direction.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ModelFindings;
