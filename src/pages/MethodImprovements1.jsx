import React from 'react';
import { 
  Image, 
  Brain
} from 'lucide-react';

// Import actual images
import figure0 from '../assets/images/figure0.png';
import figure1 from '../assets/images/figure1.png';

const MethodImprovements1 = () => {
  const enhancements = [
    {
      icon: Image,
      title: 'Denoising and Deblurring',
      description: 'Image restoration with Real-ESRGAN and Restormer.',
      figure: 'Figure 1 – Methodology pipeline (PDF p.12)',
      color: 'from-blue-500 to-cyan-500',
      imageComponent: (
        <div className="p-2 bg-white/5 rounded-lg border border-white/10 flex flex-col">
          <div className="text-center mb-1">
            <h4 className="text-sm font-semibold text-white mb-0.5">Figure 1: Basketball Players with Heatmaps</h4>
            <p className="text-xs text-gray-400">Emotional intensity analysis using heatmaps on facial expressions</p>
          </div>
          <div className="flex justify-center">
            <img 
              src={figure0} 
              alt="Basketball players with heatmaps" 
              className="max-w-48 h-auto object-contain rounded-lg shadow-lg"
            />
          </div>
        </div>
      )
    },
    {
      icon: Brain,
      title: 'Emotion Flipping',
      description: 'Flip facial emotions to test cross-modal sensitivity.',
      figure: 'Figure 2 – Emotion flipping example (PDF p.14)',
      result: 'On FA+TA cases, accuracy improved 81.25% → 83.52%.',
      color: 'from-purple-500 to-pink-500',
      imageComponent: (
        <div className="p-2 bg-white/5 rounded-lg border border-white/10 flex flex-col">
          <div className="text-center mb-1">
            <h4 className="text-sm font-semibold text-white mb-0.5">Figure 2: Emotion Flipping Study</h4>
            <p className="text-xs text-gray-400">Three-panel comparison showing original vs manipulated scenarios</p>
          </div>
          <div className="flex justify-center">
            <img 
              src={figure1} 
              alt="Emotion flipping study" 
              className="max-w-xs h-auto object-contain rounded-lg shadow-lg"
            />
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header Section */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-0.5">
          <h1 className="text-xl font-bold text-white">Method Improvements</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Part 1: Image Processing & Emotion Analysis
        </p>
      </div>

      {/* Method Improvements Details - Vertical Stack Layout */}
      <div className="space-y-4">
        {enhancements.map((enhancement, index) => (
          <div key={index} className="bg-white/10 rounded-xl border border-white/20 p-2">
            <div className="flex items-start space-x-2">
              <div className={`w-8 h-8 rounded-xl bg-gradient-to-r ${enhancement.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white text-sm font-bold">{index + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-1">
                  <enhancement.icon className="w-4 h-4 text-blue-400 mr-1" />
                  <h3 className="text-sm font-semibold text-white">{enhancement.title}</h3>
                </div>
                <p className="text-gray-300 text-xs mb-1">{enhancement.description}</p>
                
                {enhancement.result && (
                  <div className="p-1 bg-green-500/20 rounded-lg border border-green-400/30 mb-1">
                    <p className="text-green-300 text-xs font-semibold">Result: {enhancement.result}</p>
                  </div>
                )}
                
                {enhancement.example && (
                  <div className="p-1 bg-blue-500/20 rounded-lg border border-blue-400/30 mb-1">
                    <p className="text-blue-300 text-xs">{enhancement.example}</p>
                  </div>
                )}
                
                {/* Image Component - Full Size */}
                <div className="mb-1">
                  {enhancement.imageComponent && (
                    <div>
                      {React.cloneElement(enhancement.imageComponent, {
                        style: { 
                          ...enhancement.imageComponent.props.style,
                          maxHeight: 'none',
                          height: 'auto'
                        }
                      })}
                    </div>
                  )}
                </div>
                
                <div className="space-y-0.5">
                  {enhancement.figure && (
                    <div className="flex items-center text-gray-400 text-xs">
                      <Image className="w-3 h-3 mr-1" />
                      <span>{enhancement.figure}</span>
                    </div>
                  )}
                  {enhancement.figures && enhancement.figures.map((figure, figIndex) => (
                    <div key={figIndex} className="flex items-center text-gray-400 text-xs">
                      <Image className="w-3 h-3 mr-1" />
                      <span>{figure}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      </div>
    </div>
  );
};

export default MethodImprovements1;
