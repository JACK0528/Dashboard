import React from 'react';
import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';

const ArchitectureComponents = () => {
  const components = [
    {
      name: 'HAMMER Core',
      description: 'Transformer-based multimodal detection core',
      tech: 'PyTorch + Transformers',
      color: 'from-blue-500 to-purple-600',
      link: 'https://github.com/rshaojimmy/MultiModal-DeepFake'
    },
    {
      name: 'StyleCLIP',
      description: 'Text-driven facial feature manipulation via Global Direction',
      tech: 'CLIP + StyleGAN2',
      color: 'from-green-500 to-teal-600',
      link: 'https://github.com/orpatashnik/StyleCLIP'
    },
    {
      name: 'HyperStyle',
      description: 'Landmark detection and face alignment preprocessing',
      tech: 'StyleGAN + Optimization',
      color: 'from-purple-500 to-pink-600',
      link: 'https://github.com/yuval-alaluf/hyperstyle?tab=readme-ov-file'
    },
    {
      name: 'Restormer',
      description: 'Transformer-based image restoration for distorted images',
      tech: 'Experimental restoration',
      color: 'from-orange-500 to-red-600',
      link: 'https://github.com/swz30/Restormer'
    },
    {
      name: 'Real-ESRGAN',
      description: 'Real-world image super-resolution for preprocessing',
      tech: 'Experimental restoration',
      color: 'from-orange-500 to-pink-600',
      link: 'https://github.com/xinntao/Real-ESRGAN'
    },
    {
      name: 'SAM',
      description: 'Foreground-background separation using Meta\'s foundation model',
      tech: 'Segment Anything',
      color: 'from-cyan-500 to-blue-600',
      link: 'https://github.com/facebookresearch/segment-anything'
    },
    {
      name: 'Coco Torchvision',
      description: 'Prompt SAM model for segmentation tasks',
      tech: 'Prompt SAM Model',
      color: 'from-teal-600 to-cyan-500',
      link: 'https://download.pytorch.org/whl/cpu'
    },
    {
      name: 'Openai CLIP',
      description: 'FG-BG consistency checking via cross-modal comparison',
      tech: 'Compare the Foreground and Background',
      color: 'from-slate-900 to-blue-600',
      link: 'https://github.com/openai/CLIP'
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header Section */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center mb-2">
            <h1 className="text-xl font-bold text-white">Core Components</h1>
          </div>
          <p className="text-gray-300 text-xs">
            Detailed overview of all components and technologies used in HAMMER system
          </p>
          <div className="mt-2 p-2 bg-blue-500/10 rounded-lg border border-blue-400/30">
            <p className="text-blue-300 text-xs flex items-center justify-center">
              <ExternalLink size={12} className="mr-1" />
              Click on any component to visit its GitHub repository
            </p>
          </div>
        </div>

        {/* Core Components */}
        <section className="glass-card p-4 flex-1 flex flex-col">
          <h2 className="text-base font-bold text-white mb-3 text-center">Core Components</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3 flex-1">
            {components.map((component, index) => (
              <a
                key={component.name}
                href={component.link && component.link.length > 0 ? component.link : '#'}
                target={component.link && component.link.length > 0 ? '_blank' : undefined}
                rel={component.link && component.link.length > 0 ? 'noopener noreferrer' : undefined}
                className="group relative p-3 rounded-lg bg-white/10 border border-white/10 cursor-pointer transition-all duration-300 hover:scale-105 hover:bg-white/20 hover:border-white/30 hover:shadow-lg hover:shadow-blue-400/20 transform hover:-translate-y-1 flex flex-col h-full"
              >
                {/* External link icon on hover */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ExternalLink size={12} className="text-blue-400" />
                </div>
                
                {/* Gradient top bar */}
                <div className={`w-full h-1 bg-gradient-to-r ${component.color} rounded-t-lg mb-1 group-hover:h-2 transition-all duration-300`}></div>
                
                {/* Component name */}
                <h3 className="text-sm font-semibold text-white mb-1 group-hover:text-blue-300 transition-colors duration-300">
                  {component.name}
                </h3>
                
                {/* Description - use flex-1 so the content area expands automatically */}
                <p className="text-gray-300 mb-1 text-sm leading-relaxed group-hover:text-gray-200 transition-colors duration-300 flex-1">
                  {component.description}
                </p>
                
                {/* Technology tags - fixed at bottom */}
                <div className="mt-auto">
                  <div className="tech-badge text-sm group-hover:bg-blue-500/20 group-hover:text-blue-300 transition-all duration-300 w-full text-center py-1 px-2 rounded-lg">
                    {component.tech}
                  </div>
                </div>
                
                {/* Click hint animation */}
                <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all duration-300 pointer-events-none"></div>
              </a>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ArchitectureComponents;
