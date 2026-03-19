import React from 'react';
import { 
  Image, 
  Target
} from 'lucide-react';

// Import actual images
import figure5 from '../assets/images/figure5.png';
import figure6 from '../assets/images/figure6.png';

const ForegroundBackgroundConsistency = () => {
  const enhancement = {
    icon: Target,
    title: 'Foreground–Background Consistency',
    description: 'Segment subjects (SAM) and check semantic match with CLIP embeddings.',
    example: 'Example: Trump in front of a volcano → low similarity → likely fake.',
    figures: [
      'Figure 6 – HAMMER model on Trump-volcano (PDF p.17)',
      'Figure 7 – SAM model separation visual (PDF p.18)'
    ],
    color: 'from-orange-500 to-red-500',
    imageComponent: (
      <div className="flex flex-col space-y-2">
        <div className="p-2 bg-white/5 rounded-lg border border-white/10 flex flex-col">
          <div className="text-center mb-1">
            <h4 className="text-sm font-semibold text-white">Figure 6: Trump-Volcano Analysis</h4>
            <p className="text-xs text-gray-400">HAMMER model assessment of manipulated image</p>
          </div>
          <div className="flex justify-center">
            <img 
              src={figure5} 
              alt="Trump volcano analysis" 
              className="max-w-sm h-auto object-contain rounded-lg shadow-lg"
            />
          </div>
        </div>
        
        <div className="p-2 bg-white/5 rounded-lg border border-white/10 flex flex-col">
          <div className="text-center mb-1">
            <h4 className="text-sm font-semibold text-white">Figure 7: SAM Model Separation</h4>
            <p className="text-xs text-gray-400">Foreground-background segmentation visualization</p>
          </div>
          <div className="flex justify-center">
            <img 
              src={figure6} 
              alt="SAM model separation" 
              className="max-w-sm h-auto object-contain rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    )
  };

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header Section */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-0.5">
          <h1 className="text-xl font-bold text-white">Foreground–Background Consistency</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Method Improvement: Semantic Analysis
        </p>
      </div>

      {/* Method Improvement Details */}
      <div>
        <div className="bg-white/10 rounded-xl border border-white/20 p-2">
          <div className="flex items-start space-x-2">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${enhancement.color} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-lg font-bold">4</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center mb-1">
                <enhancement.icon className="w-4 h-4 text-blue-400 mr-1" />
                <h3 className="text-sm font-semibold text-white">{enhancement.title}</h3>
              </div>
              <p className="text-gray-300 text-xs mb-1">{enhancement.description}</p>
              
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
      </div>
      </div>
    </div>
  );
};

export default ForegroundBackgroundConsistency;
