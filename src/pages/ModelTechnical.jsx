import React from 'react';
import { 
  Brain, 
  FileText, 
  Network, 
  Cpu, 
  ArrowLeft,
  Settings
} from 'lucide-react';

const ModelTechnical = () => {
  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header Section */}
        <div className="text-center mb-2">
          <div className="flex items-center justify-center mb-1">
            <h1 className="text-xl font-bold text-white">Technical Architecture</h1>
          </div>
          <p className="text-gray-300 text-base">
            Detailed technical specifications and implementation details of HAMMER
          </p>
        </div>

        {/* Technical Architecture */}
        <section className="glass-card p-2 flex-1 flex flex-col">
          <h2 className="text-lg font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-1">HAMMER Core Architecture</h2>
          <div className="grid md:grid-cols-2 gap-2 flex-1">
            <div className="space-y-1">
              <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                <div className="flex items-center mb-1">
                  <Brain className="w-5 h-5 text-blue-400 mr-2" />
                  <h4 className="text-base font-semibold text-white">Vision Transformer</h4>
                </div>
                <p className="text-gray-300 text-sm">
                  DeiT-Base (patch_size=16, embed_dim=768, depth=12, num_heads=12)
                </p>
              </div>
              <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                <div className="flex items-center mb-1">
                  <FileText className="w-5 h-5 text-blue-400 mr-2" />
                  <h4 className="text-base font-semibold text-white">BERT Text Encoder</h4>
                </div>
                <p className="text-gray-300 text-sm">
                  BERT-based token classification for text understanding
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                <div className="flex items-center mb-1">
                  <Network className="w-5 h-5 text-blue-400 mr-2" />
                  <h4 className="text-base font-semibold text-white">Cross-Modal Fusion</h4>
                </div>
                <p className="text-gray-300 text-sm">
                  Hierarchical attention mechanism for image-text alignment
                </p>
              </div>
              <div className="p-2 bg-white/10 rounded-lg border border-white/10">
                <div className="flex items-center mb-1">
                  <Cpu className="w-5 h-5 text-blue-400 mr-2" />
                  <h4 className="text-base font-semibold text-white">Multi-Head Output</h4>
                </div>
                <p className="text-gray-300 text-sm">
                  ITM head, bbox head, and multi-class head
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="glass-card p-2 flex-1 flex flex-col">
          <h2 className="text-lg font-bold bg-gradient-to-r from-orange-400 to-pink-400 bg-clip-text text-transparent mb-1">Key Features</h2>
          <div className="grid md:grid-cols-2 gap-1 flex-1">
            <div className="p-2 bg-white/10 rounded-lg border border-white/20">
              <h4 className="text-white font-semibold mb-1 text-sm">Hierarchical Reasoning</h4>
              <p className="text-gray-300 text-sm">
                Multi-level attention mechanism for complex patterns
              </p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg border border-white/20">
              <h4 className="text-white font-semibold mb-1 text-sm">Explainable Detection</h4>
              <p className="text-gray-300 text-sm">
                Detailed explanations of manipulation locations
              </p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg border border-white/20">
              <h4 className="text-white font-semibold mb-1 text-sm">Real-time Processing</h4>
              <p className="text-gray-300 text-sm">
                Optimized for efficient multimodal inference
              </p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg border border-white/20">
              <h4 className="text-white font-semibold mb-1 text-sm">Multi-modal Understanding</h4>
              <p className="text-gray-300 text-sm">
                Joint analysis of visual and textual cues
              </p>
            </div>
          </div>
        </section>

        {/* Method Improvements Link */}
        <section className="glass-card p-2 flex-1 flex flex-col">
          <h2 className="text-lg font-bold bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent mb-1">Enhanced with Method Improvements</h2>
          <div className="grid md:grid-cols-2 gap-1 flex-1">
            <div className="p-2 bg-white/10 rounded-lg border border-white/20">
              <h4 className="text-white font-semibold mb-1 text-sm">Denoising & Deblurring</h4>
              <p className="text-gray-300 text-sm">
                Image quality restoration and enhancement
              </p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg border border-white/20">
              <h4 className="text-white font-semibold mb-1 text-sm">Emotion Flipping</h4>
              <p className="text-gray-300 text-sm">
                Facial expression manipulation detection
              </p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg border border-white/20">
              <h4 className="text-white font-semibold mb-1 text-sm">Reverse Image Search</h4>
              <p className="text-gray-300 text-sm">
                Source image identification and verification
              </p>
            </div>
            <div className="p-2 bg-white/10 rounded-lg border border-white/20">
              <h4 className="text-white font-semibold mb-1 text-sm">Foreground-Background Consistency</h4>
              <p className="text-gray-300 text-sm">
                Contextual coherence analysis
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ModelTechnical;
