import React from 'react';
import { FileText, Image, AlertTriangle, CheckCircle, Eye, Target, Users } from 'lucide-react';

const DGM4ManipulationTypes = () => {
  const manipulationTypes = [
    {
      type: "Face Swap",
      description: "Complete replacement of one person's face with another",
      icon: Image,
      color: "from-blue-500 to-cyan-500",
      examples: [
        "Celebrity face replacement in news photos",
        "Political figure face swap in public events",
        "Identity substitution in social media posts",
        "Cross-gender face swapping techniques"
      ],
      characteristics: [
        "Complete facial identity replacement",
        "Maintains original image context",
        "Preserves lighting and pose",
        "Changes personal identity"
      ],
      detection: [
        "Facial landmark analysis",
        "Identity consistency checking",
        "Lighting and shadow verification",
        "Biometric feature analysis"
      ],
      count: "750 samples"
    },
    {
      type: "Face Attribute",
      description: "Modification of specific facial attributes (age, gender, expression)",
      icon: AlertTriangle,
      color: "from-green-500 to-teal-500",
      examples: [
        "Age progression/regression manipulation",
        "Gender attribute modification",
        "Facial expression changes",
        "Hair color/style alterations"
      ],
      characteristics: [
        "Selective attribute modification",
        "Preserves overall facial structure",
        "Changes specific characteristics",
        "Maintains identity recognition"
      ],
      detection: [
        "Attribute-level analysis",
        "Facial feature consistency checking",
        "Age/gender verification",
        "Expression pattern analysis"
      ],
      count: "750 samples"
    },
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
        "Biometric comparison",
        "Context consistency analysis",
        "Biometric comparison",
        "Historical accuracy checking"
      ],
      count: "750 samples"
    }
  ];

  const detectionMethods = [
    {
      method: "Cross-Modal Consistency",
      description: "Analyzing alignment between image and text content",
      icon: Eye,
      details: [
        "Visual-text semantic matching",
        "Spatial relationship analysis",
        "Temporal consistency verification",
        "Contextual coherence assessment"
      ]
    },
    {
      method: "Biometric Analysis",
      description: "Facial feature and identity verification",
      icon: Target,
      details: [
        "Facial landmark detection",
        "Identity consistency checking",
        "Biometric feature comparison",
        "Anomaly detection algorithms"
      ]
    },
    {
      method: "Quality Assessment",
      description: "Technical quality and authenticity evaluation",
      icon: CheckCircle,
      details: [
        "Image quality metrics",
        "Compression artifact analysis",
        "Lighting and shadow verification",
        "Qualitative attribute assessment"
      ]
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="flex items-center justify-center mb-3">
          <h1 className="text-3xl font-bold text-white">DGM4 Manipulation Types</h1>
        </div>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Comprehensive analysis of manipulation techniques in the DGM4 dataset
        </p>
      </div>

      {/* Manipulation Types */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        {manipulationTypes.map((manipulation, index) => (
          <div key={index} className="glass-card p-4">
            <div className="flex items-center mb-3">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${manipulation.color} flex items-center justify-center mr-4`}>
                <manipulation.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-0.5">{manipulation.type}</h3>
                <p className="text-gray-300 text-sm">{manipulation.description}</p>
              </div>
            </div>
            
            <div className="mb-4">
              <div className="text-2xl font-bold text-orange-400 mb-1">{manipulation.count}</div>
              <div className="text-gray-400 text-sm">Total Samples</div>
            </div>
            
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-semibold text-white mb-2">Examples:</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  {manipulation.examples.map((example, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-orange-400 mr-2">•</span>
                      {example}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-white mb-2">Characteristics:</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  {manipulation.characteristics.map((char, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-green-400 mr-2">•</span>
                      {char}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                <h4 className="text-sm font-semibold text-white mb-2">Detection Methods:</h4>
                <ul className="text-gray-300 text-sm space-y-1">
                  {manipulation.detection.map((method, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="text-blue-400 mr-2">•</span>
                      {method}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detection Methods */}
      <div className="glass-card p-6 mb-8">
        <h2 className="text-2xl font-bold text-white mb-6">Detection Methods</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {detectionMethods.map((method, index) => (
            <div key={index} className="p-4 bg-white/10 rounded-lg border border-white/10">
              <div className="flex items-center mb-3">
                <method.icon className="w-8 h-8 text-blue-400 mr-3" />
                <h3 className="text-lg font-semibold text-white">{method.method}</h3>
              </div>
              <p className="text-gray-300 text-sm mb-3">{method.description}</p>
              <ul className="text-gray-300 text-sm space-y-1">
                {method.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-blue-400 mr-2">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Overall Statistics */}
      <div className="glass-card p-6">
        <h2 className="text-2xl font-bold text-white mb-6">Overall Manipulation Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-400 mb-1">3,000</div>
            <div className="text-gray-400 text-sm">Total Samples</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-400 mb-1">4</div>
            <div className="text-gray-400 text-sm">Manipulation Types</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-400 mb-1">750</div>
            <div className="text-gray-400 text-sm">Samples per Type</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-400 mb-1">750</div>
            <div className="text-gray-400 text-sm">Identity</div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default DGM4ManipulationTypes;