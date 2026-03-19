import React from 'react';
import { 
  Image, 
  Search
} from 'lucide-react';

// Import actual images
import figure2 from '../assets/images/figure2.png';
import figure3 from '../assets/images/figure3.png';
import figure4 from '../assets/images/figure4.png';

const ReverseImageSearch = () => {
  const enhancement = {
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
      <div className="flex flex-col space-y-2">
        <div className="p-2 bg-white/5 rounded-lg border border-white/10 flex flex-col">
          <div className="text-center mb-1">
            <h4 className="text-sm font-semibold text-white">Figure 3: Veteran Portrait</h4>
            <p className="text-xs text-gray-400">Original image for comparison</p>
          </div>
          <div className="flex justify-center">
            <img 
              src={figure2} 
              alt="Veteran portrait" 
              className="max-w-xs h-auto object-contain rounded-lg shadow-lg"
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div className="p-2 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-1">
              <h5 className="text-sm font-semibold text-white">Figure 4: Manipulated</h5>
              <p className="text-xs text-gray-400">X Factor - Smiling Face</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={figure3} 
                alt="X Factor manipulated" 
                className="max-w-sm h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
          </div>
          
          <div className="p-2 bg-white/5 rounded-lg border border-white/10 flex flex-col">
            <div className="text-center mb-1">
              <h5 className="text-sm font-semibold text-white">Figure 5: Original</h5>
              <p className="text-xs text-gray-400">X Factor - Sad Expression</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={figure4} 
                alt="X Factor original" 
                className="max-w-48 h-auto object-contain rounded-lg shadow-lg"
              />
            </div>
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
          <h1 className="text-xl font-bold text-white">Reverse Image Search</h1>
        </div>
        <p className="text-gray-300 text-sm">
          Method Improvement: Search & Verification
        </p>
      </div>

      {/* Method Improvement Details */}
      <div>
        <div className="bg-white/10 rounded-xl border border-white/20 p-2">
          <div className="flex items-start space-x-2">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${enhancement.color} flex items-center justify-center flex-shrink-0`}>
              <span className="text-white text-lg font-bold">3</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center mb-1">
                <enhancement.icon className="w-4 h-4 text-blue-400 mr-1" />
                <h3 className="text-sm font-semibold text-white">{enhancement.title}</h3>
              </div>
              <p className="text-gray-300 text-xs mb-1">{enhancement.description}</p>
              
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

export default ReverseImageSearch;
