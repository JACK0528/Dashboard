import React from 'react';
import { 
  Search, 
  Database, 
  Settings, 
  Target, 
  BarChart3, 
  Eye, 
  ArrowRight
} from 'lucide-react';

const ModelOverview = () => {
  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header Section */}
        <div className="text-center mb-1">
          <h1 className="text-lg font-bold text-white mb-0">The HAMMER Model</h1>
          <p className="text-gray-300 text-xs leading-relaxed">
            A comprehensive approach to detecting multimodal disinformation through advanced AI techniques
          </p>
        </div>

        {/* Model Overview Card */}
        <section className="glass-card p-3 flex-1 flex flex-col">
          <div className="flex items-center mb-1">
            <h2 className="text-base font-bold text-white">Model Overview</h2>
          </div>
          <p className="text-gray-300 text-xs mb-2 leading-relaxed">
            HAMMER (HierArchical Multi-modal Manipulation Reasoning TRansformer) is a state-of-the-art multimodal disinformation detection model that combines binary classification, multi-label classification, and precise grounding capabilities.
          </p>
          
          <div className="grid md:grid-cols-3 gap-2 mb-2 flex-1">
            <div className="p-2 bg-white/10 rounded-lg border border-white/10 text-center">
              <Target className="w-4 h-4 text-blue-400 mx-auto mb-1" />
              <h3 className="text-xs font-semibold text-white mb-1">Binary Classification</h3>
              <p className="text-gray-300 text-xs">Real vs manipulated content detection</p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg border border-white/10 text-center">
              <BarChart3 className="w-4 h-4 text-green-400 mx-auto mb-1" />
              <h3 className="text-xs font-semibold text-white mb-1">Multi-label Classification</h3>
              <p className="text-gray-300 text-xs">FS, FA, TS, TA manipulation types</p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg border border-white/10 text-center">
              <Eye className="w-4 h-4 text-purple-400 mx-auto mb-1" />
              <h3 className="text-xs font-semibold text-white mb-1">Grounding</h3>
              <p className="text-gray-300 text-xs">Localizes manipulated regions precisely</p>
            </div>
          </div>

          <div className="p-2 bg-green-500/20 rounded-lg border border-green-400/30">
            <p className="text-green-300 font-semibold text-xs">
              Core Strength: Explains where and how manipulation occurs with high precision and interpretability.
            </p>
          </div>
        </section>

        {/* Background Section */}
        <section className="glass-card p-3 flex-1 flex flex-col">
          <div className="flex items-center mb-1">
            <h2 className="text-base font-bold text-white">Background</h2>
          </div>
          <div className="space-y-1 text-gray-300 text-xs leading-relaxed flex-1">
            <p>
              Disinformation spreads faster than real news on social media, influencing elections, 
              public health, and global issues. The rapid dissemination of false information poses 
              significant challenges to democratic processes and public trust.
            </p>
            <p>
              This research applies the HAMMER model to detect multimodal disinformation (images + text), 
              addressing the growing need for automated systems that can identify and analyze 
              sophisticated manipulation techniques across different media formats.
            </p>
          </div>
        </section>

        {/* Dataset Section */}
        <section className="glass-card p-3 flex-1 flex flex-col">
          <div className="flex items-center mb-1">
            <h2 className="text-base font-bold text-white">Dataset: DGM4</h2>
          </div>
          <p className="text-gray-300 text-xs mb-2 leading-relaxed">
            The DGM4 dataset simulates manipulated news pairs with four distinct manipulation types:
          </p>
          
          <div className="grid md:grid-cols-2 gap-2 mb-2 flex-1">
            <div className="space-y-1">
              <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                <h3 className="text-xs font-semibold text-white mb-1">FS (Face Swap)</h3>
                <p className="text-gray-300 text-xs">Replace one person's face with another using advanced face swapping techniques.</p>
              </div>
              <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                <h3 className="text-xs font-semibold text-white mb-1">FA (Face Attribute)</h3>
                <p className="text-gray-300 text-xs">Change facial expressions and attributes (e.g., smile → frown, age modification).</p>
              </div>
            </div>
            <div className="space-y-1">
              <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                <h3 className="text-xs font-semibold text-white mb-1">TS (Text Swap)</h3>
                <p className="text-gray-300 text-xs">Replace the original caption with a different sentence while maintaining context.</p>
              </div>
              <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                <h3 className="text-xs font-semibold text-white mb-1">TA (Text Attribute)</h3>
                <p className="text-gray-300 text-xs">Flip sentiment in text (neutral/positive → negative) to change meaning.</p>
              </div>
            </div>
          </div>
          
          <div className="p-2 bg-blue-500/20 rounded-lg border border-blue-400/30">
            <p className="text-blue-300 font-semibold text-xs">
              Contains 230k samples, with over 150k manipulated pairs covering diverse manipulation scenarios.
            </p>
          </div>
        </section>

      </div>
    </div>
  );
};

export default ModelOverview;
