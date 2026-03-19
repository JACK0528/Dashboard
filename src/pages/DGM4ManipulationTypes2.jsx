import React from 'react';
import { CheckCircle, Users } from 'lucide-react';

const DGM4ManipulationTypes2 = () => {
  const manipulationTypes = [
    {
      type: "Expression",
      description: "Manipulation of facial expressions and emotional states",
      icon: CheckCircle,
      color: "from-purple-500 to-pink-500",
      examples: [
        "Emotional state manipulation",
        "Facial expression synthesis",
        "Mood-based expression changes",
        "Contextual expression modification"
      ],
      characteristics: [
        "Expression-specific changes",
        "Preserves facial identity",
        "Contextual appropriateness",
        "Emotional state alteration"
      ],
      detection: [
        "Expression pattern analysis",
        "Emotional consistency checking",
        "Contextual appropriateness verification",
        "Facial muscle movement analysis"
      ],
      count: "750 samples"
    },
    {
      type: "Identity",
      description: "Complete identity replacement or modification",
      icon: Users,
      color: "from-orange-500 to-red-500",
      examples: [
        "Complete identity substitution",
        "Identity attribute modification",
        "Cross-identity manipulation",
        "Identity preservation techniques"
      ],
      characteristics: [
        "Complete identity change",
        "Maintains image quality",
        "Preserves contextual information",
        "Changes personal identification"
      ],
      detection: [
        "Identity verification systems",
        "Biometric consistency analysis",
        "Cross-reference validation",
        "Identity attribute verification"
      ],
      count: "750 samples"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-0">
        <div className="flex items-center justify-center mb-1">
          <h1 className="text-2xl font-bold text-white">DGM4 Manipulation Types - Part 2</h1>
        </div>
        <p className="text-base text-gray-300 max-w-2xl mx-auto">
          Expression and Identity manipulation techniques in the DGM4 dataset
        </p>
      </div>

      {/* Manipulation Types */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 mb-2">
        {manipulationTypes.map((manipulation, index) => (
          <div key={index} className="glass-card p-2">
            <div className="flex items-center mb-1">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${manipulation.color} flex items-center justify-center mr-4`}>
                <manipulation.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-0.5">{manipulation.type}</h3>
                <p className="text-gray-300 text-sm">{manipulation.description}</p>
              </div>
            </div>
            
            
            <div className="space-y-0.5">
              <div>
                <h4 className="text-sm font-semibold text-white mb-0.5">Examples:</h4>
                <ul className="text-gray-300 text-sm space-y-0">
                  {manipulation.examples.map((example, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-orange-400 mr-2">•</span>
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-white mb-0.5">Characteristics:</h4>
                <ul className="text-gray-300 text-sm space-y-0">
                  {manipulation.characteristics.map((characteristic, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-orange-400 mr-2">•</span>
                      {characteristic}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-white mb-0.5">Detection Methods:</h4>
                <ul className="text-gray-300 text-sm space-y-0">
                  {manipulation.detection.map((method, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-orange-400 mr-2">•</span>
                      {method}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Analysis Summary */}
      <div className="glass-card p-3">
        <h2 className="text-lg font-bold text-white mb-2">Analysis Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="p-2 bg-white/10 rounded-lg border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-1">Expression Analysis</h3>
            <ul className="text-gray-300 text-sm space-y-0.5">
              <li>• Emotional state manipulation techniques</li>
              <li>• Facial expression synthesis methods</li>
              <li>• Context-aware expression changes</li>
              <li>• Detection through pattern analysis</li>
            </ul>
          </div>
          
          <div className="p-2 bg-white/10 rounded-lg border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-1">Identity Analysis</h3>
            <ul className="text-gray-300 text-sm space-y-0.5">
              <li>• Complete identity replacement</li>
              <li>• Identity attribute modification</li>
              <li>• Cross-identity manipulation</li>
              <li>• Biometric verification challenges</li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default DGM4ManipulationTypes2;
