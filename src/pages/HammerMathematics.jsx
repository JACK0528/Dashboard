import React from 'react';
import { Code, Sigma, Target, Brain } from 'lucide-react';

const HammerMathematics = () => {
  const mathematicalFormulations = [
    {
      title: "Cross-Modal Attention",
      formula: "A_{ij} = \\frac{Q_i K_j^T}{\\sqrt{d_k}}",
      description: "Attention mechanism for cross-modal alignment",
      icon: Brain,
      details: [
        "Q: Query matrix from visual features",
        "K: Key matrix from textual features",
        "d_k: Key dimension for scaling",
        "A: Attention weights matrix"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Hierarchical Fusion",
      formula: "F = \\alpha F_v + \\beta F_t + \\gamma F_{cross}",
      description: "Multi-level feature\nfusion strategy",
      icon: Target,
      details: [
        "F_v: Visual feature representation",
        "F_t: Textual feature representation",
        "F_cross: Cross-modal interaction features",
        "α, β, γ: Learnable fusion weights"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Multi-Task Loss",
      formula: "L = \\lambda_1 L_{ITM} + \\lambda_2 L_{bbox} + \\lambda_3 L_{cls}",
      description: "Combined loss function for multi-task learning",
      icon: Sigma,
      details: [
        "L_ITM: Image-Text Matching loss",
        "L_bbox: Bounding box regression loss",
        "L_cls: Multi-class classification loss",
        "λ₁, λ₂, λ₃: Loss weighting parameters"
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  const parameters = [
    { symbol: "d_k", description: "Key dimension", value: "64" },
    { symbol: "λ₁, λ₂, λ₃", description: "Loss weights", value: "1.0, 0.5, 1.0" },
    { symbol: "α, β, γ", description: "Fusion weights", value: "0.4, 0.3, 0.3" }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-1">
        <div className="flex items-center justify-center mb-0.5">
          <h1 className="text-2xl font-bold text-white">Mathematical Formulations</h1>
        </div>
        <p className="text-gray-300 text-base">
          Mathematical principles and formulations underlying HAMMER architecture
        </p>
      </div>

      {/* Mathematical Formulations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 mb-3">
        {mathematicalFormulations.map((formulation, index) => (
          <div key={index} className="glass-card p-4 flex flex-col">
            <div className="flex items-center mb-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${formulation.color} flex items-center justify-center mr-4 flex-shrink-0`}>
                <formulation.icon className="w-6 h-6 text-white flex-shrink-0" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{formulation.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">{formulation.description}</p>
              </div>
            </div>
            
            <div className="bg-gray-800/50 p-4 rounded-lg mb-3 border border-gray-700/50 flex-shrink-0">
              <code className="text-green-400 text-base font-mono block text-center leading-relaxed">{formulation.formula}</code>
            </div>
            
            <div className="space-y-2 flex-1">
              {formulation.details.map((detail, idx) => (
                <div key={idx} className="flex items-start space-x-2">
                  <span className="text-purple-400 font-bold mt-0.5 flex-shrink-0">•</span>
                  <span className="text-gray-300 text-sm leading-relaxed">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Parameters */}
      <div className="glass-card p-4">
        <h2 className="text-xl font-bold text-white mb-2">Key Parameters</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
          {parameters.map((param, index) => (
            <div key={index} className="text-center p-3 bg-white/10 rounded-lg border border-white/10">
              <div className="text-2xl font-bold text-blue-400 mb-1">{param.symbol}</div>
              <div className="text-sm font-semibold text-white mb-1">{param.description}</div>
              <div className="text-sm text-gray-400">{param.value}</div>
            </div>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
};

export default HammerMathematics;