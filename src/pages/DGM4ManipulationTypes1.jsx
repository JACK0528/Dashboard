import React from 'react';
import { Image, AlertTriangle } from 'lucide-react';

const DGM4ManipulationTypes1 = () => {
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
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-0">
        <div className="flex items-center justify-center mb-1">
          <h1 className="text-2xl font-bold text-white">DGM4 Manipulation Types - Part 1</h1>
        </div>
        <p className="text-base text-gray-300 max-w-2xl mx-auto">
          Face Swap and Face Attribute manipulation techniques in the DGM4 dataset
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
            <h3 className="text-sm font-semibold text-white mb-1">Face Swap Analysis</h3>
            <ul className="text-gray-300 text-sm space-y-0.5">
              <li>• Complete identity replacement techniques</li>
              <li>• High-quality face swapping methods</li>
              <li>• Context preservation challenges</li>
              <li>• Detection through biometric analysis</li>
            </ul>
          </div>
          
          <div className="p-2 bg-white/10 rounded-lg border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-1">Face Attribute Analysis</h3>
            <ul className="text-gray-300 text-sm space-y-0.5">
              <li>• Selective attribute modification</li>
              <li>• Age and gender manipulation</li>
              <li>• Expression and appearance changes</li>
              <li>• Identity preservation techniques</li>
            </ul>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default DGM4ManipulationTypes1;
