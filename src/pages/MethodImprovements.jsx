import React from 'react';
import { 
  Image, 
  Brain, 
  Search, 
  Target, 
  Lightbulb
} from 'lucide-react';

// Import actual images
import figure0 from '../assets/images/figure0.png';
import figure1 from '../assets/images/figure1.png';
import figure2 from '../assets/images/figure2.png';
import figure3 from '../assets/images/figure3.png';
import figure4 from '../assets/images/figure4.png';
import figure5 from '../assets/images/figure5.png';
import figure6 from '../assets/images/figure6.png';

const MethodImprovements = () => {
  const enhancements = [
    {
      icon: Image,
      title: 'Denoising and Deblurring',
      description: 'Image restoration with Real-ESRGAN and Restormer.',
      figure: 'Figure 1 – Methodology pipeline (PDF p.12)',
      color: 'from-blue-500 to-cyan-500',
      imageComponent: (
        <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex flex-col">
          <div className="text-center mb-3">
            <h4 className="text-lg font-semibold text-white mb-2">Figure 1: Basketball Players with Heatmaps</h4>
            <p className="text-sm text-gray-400">Emotional intensity analysis using heatmaps on facial expressions</p>
          </div>
          <div className="flex justify-center">
            <img 
              src={figure0} 
              alt="Basketball players with heatmaps" 
              className="max-w-full h-auto object-contain rounded-lg shadow-lg"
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
        <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex flex-col">
          <div className="text-center mb-3">
            <h4 className="text-lg font-semibold text-white mb-2">Figure 2: Emotion Flipping Study</h4>
            <p className="text-sm text-gray-400">Three-panel comparison showing original vs manipulated scenarios</p>
          </div>
          <div className="flex justify-center">
            <img 
              src={figure1} 
              alt="Emotion flipping study" 
              className="max-w-full h-auto object-contain rounded-lg shadow-lg"
            />
          </div>
        </div>
      )
    },
    {
      icon: Search,
      title: 'Reverse Image Search',
      description: 'Compare manipulated images with originals via Google reverse search.',
      figures: [
        'Figure 3 – FA example from DGM4 (PDF p.15)',
        'Figure 4 – False classification of FA+TA (PDF p.16)',
        'Figure 5 – Original image (PDF p.16)'
      ],
      color: 'from-green-500 to-teal-500',
      imageComponent: (
        <div className="flex flex-col space-y-4">
          <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-3">
              <h4 className="text-lg font-semibold text-white">Figure 3: Veteran Portrait</h4>
              <p className="text-sm text-gray-400">Original image for comparison</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={figure2} 
                alt="Veteran portrait" 
                className="max-w-full h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
          
          <div className="flex flex-col space-y-4">
            <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex flex-col">
              <div className="text-center mb-3">
                <h5 className="text-lg font-semibold text-white">Figure 4: Manipulated</h5>
                <p className="text-sm text-gray-400">X Factor - Smiling Face</p>
              </div>
              <div className="flex justify-center">
                <img 
                  src={figure3} 
                  alt="X Factor manipulated" 
                  className="max-w-full h-auto object-contain rounded-lg shadow-lg"
                />
              </div>
            </div>
            
            <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex flex-col">
              <div className="text-center mb-3">
                <h5 className="text-lg font-semibold text-white">Figure 5: Original</h5>
                <p className="text-sm text-gray-400">X Factor - Sad Expression</p>
              </div>
              <div className="flex justify-center">
                <img 
                  src={figure4} 
                  alt="X Factor original" 
                  className="max-w-full h-auto object-contain rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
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
        <div className="flex flex-col space-y-4">
          <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-3">
              <h4 className="text-lg font-semibold text-white">Figure 6: Trump-Volcano Analysis</h4>
              <p className="text-sm text-gray-400">HAMMER model assessment of manipulated image</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={figure5} 
                alt="Trump volcano analysis" 
                className="max-w-full h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
          
          <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-3">
              <h4 className="text-lg font-semibold text-white">Figure 7: SAM Model Separation</h4>
              <p className="text-sm text-gray-400">Foreground-background segmentation visualization</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={figure6} 
                alt="SAM model separation" 
                className="max-w-full h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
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
        <div className="flex items-center justify-center mb-2">
          <h1 className="text-3xl font-bold text-white">Method Improvements</h1>
        </div>
        <p className="text-gray-300 text-lg">
          Four enhancements were added:
        </p>
      </div>

      {/* Method Improvements Details - Vertical Stack Layout */}
      <div className="space-y-4">
        {enhancements.map((enhancement, index) => (
          <div key={index} className="bg-white/10 rounded-xl border border-white/20 p-6">
            <div className="flex items-start space-x-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${enhancement.color} flex items-center justify-center flex-shrink-0`}>
                <span className="text-white text-lg font-bold">{index + 1}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center mb-3">
                  <enhancement.icon className="w-6 h-6 text-blue-400 mr-2" />
                  <h3 className="text-xl font-semibold text-white">{enhancement.title}</h3>
                </div>
                <p className="text-gray-300 text-base mb-4 leading-relaxed">{enhancement.description}</p>
                
                {enhancement.result && (
                  <div className="p-3 bg-green-500/20 rounded-lg border border-green-400/30 mb-4">
                    <p className="text-green-300 text-sm font-semibold">Result: {enhancement.result}</p>
                  </div>
                )}
                
                {enhancement.example && (
                  <div className="p-3 bg-blue-500/20 rounded-lg border border-blue-400/30 mb-4">
                    <p className="text-blue-300 text-sm">{enhancement.example}</p>
                  </div>
                )}
                
                {/* Image Component - Full Size */}
                <div className="mb-4">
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
                
                <div className="space-y-2">
                  {enhancement.figure && (
                    <div className="flex items-center text-gray-400 text-sm">
                      <Image className="w-4 h-4 mr-2" />
                      <span>{enhancement.figure}</span>
                    </div>
                  )}
                  {enhancement.figures && enhancement.figures.map((figure, figIndex) => (
                    <div key={figIndex} className="flex items-center text-gray-400 text-sm">
                      <Image className="w-4 h-4 mr-2" />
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

export default MethodImprovements;
