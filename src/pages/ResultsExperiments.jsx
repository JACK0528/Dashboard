import React from 'react';
import { 
  Eye, 
  Zap, 
  Target, 
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

const ResultsExperiments = () => {
  const experimentResults = [
    {
      title: 'Emotional Manipulation Detection',
      description: 'Detection performance after StyleCLIP emotional expression editing',
      accuracy: '96.1%',
      samples: 1250,
      icon: Eye
    },
    {
      title: 'Post-Restoration Detection',
      description: 'Detection performance after Restormer and Real-ESRGAN restoration',
      accuracy: '92.8%',
      samples: 980,
      icon: Zap
    },
    {
      title: 'Foreground-Background Consistency',
      description: 'Foreground-background consistency check based on SAM segmentation',
      accuracy: '89.4%',
      samples: 750,
      icon: Target
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header Section */}
      <div className="text-center mb-4">
        <div className="flex items-center justify-center mb-2">
          <h1 className="text-2xl font-bold text-white">Experimental Results</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Specialized experimental results and ablation studies
        </p>
      </div>

      {/* Experiment Results */}
      <section className="glass-card p-4">
        <h2 className="text-lg font-bold text-white mb-4 text-center">Specialized Experimental Results</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {experimentResults.map((experiment) => {
            const Icon = experiment.icon;
            return (
              <div key={experiment.title} className="p-3 rounded-lg bg-white/10 border border-white/10">
                <Icon className="w-6 h-6 text-blue-400 mb-2" />
                <h3 className="text-sm font-semibold text-white mb-1">{experiment.title}</h3>
                <p className="text-gray-300 text-xs mb-2">{experiment.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-green-400">{experiment.accuracy}</span>
                  <span className="text-gray-400 text-xs">{experiment.samples} samples</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Ablation Studies */}
      <section className="glass-card p-4">
        <h2 className="text-lg font-bold text-white mb-4 text-center">Ablation Studies</h2>
        <div className="grid md:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-2">Component Analysis</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                <span className="text-gray-300 text-xs">HAMMER Base Model</span>
                <span className="text-green-400 font-semibold text-xs">89.2%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                <span className="text-gray-300 text-xs">+ Image Restoration</span>
                <span className="text-blue-400 font-semibold text-xs">91.5%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                <span className="text-gray-300 text-xs">+ Emotion Flipping</span>
                <span className="text-purple-400 font-semibold text-xs">93.1%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                <span className="text-gray-300 text-xs">+ FG-BG Consistency</span>
                <span className="text-orange-400 font-semibold text-xs">94.2%</span>
              </div>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-2">Manipulation Type Performance</h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                <span className="text-gray-300 text-xs">Face Swap (FS)</span>
                <span className="text-green-400 font-semibold text-xs">95.8%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                <span className="text-gray-300 text-xs">Face Attribute (FA)</span>
                <span className="text-blue-400 font-semibold text-xs">96.1%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                <span className="text-gray-300 text-xs">Text Swap (TS)</span>
                <span className="text-purple-400 font-semibold text-xs">92.3%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-white/5 rounded-lg">
                <span className="text-gray-300 text-xs">Text Attribute (TA)</span>
                <span className="text-orange-400 font-semibold text-xs">91.7%</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      </div>
    </div>
  );
};

export default ResultsExperiments;
