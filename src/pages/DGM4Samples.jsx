import React from 'react';
import { Image, Filter, Eye, Download } from 'lucide-react';

const DGM4Samples = () => {
  const sampleCategories = [
    {
      category: "Face Swap",
      count: "750 samples",
      description: "Complete face replacement examples",
      icon: Image,
      color: "from-blue-500 to-cyan-500"
    },
    {
      category: "Face Attribute",
      count: "750 samples",
      description: "Facial attribute modification examples",
      icon: Filter,
      color: "from-green-500 to-teal-500"
    },
    {
      category: "Expression",
      count: "750 samples",
      description: "Facial expression manipulation examples",
      icon: Eye,
      color: "from-purple-500 to-pink-500"
    },
    {
      category: "Identity",
      count: "750 samples",
      description: "Identity replacement examples",
      icon: Download,
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-4">
        <div className="flex items-center justify-center mb-2">
          <h1 className="text-3xl font-bold text-white">DGM4 Sample Gallery</h1>
        </div>
        <p className="text-gray-300 text-lg">
          Interactive gallery showcasing DGM4 dataset samples
        </p>
      </div>

      {/* Sample Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
        {sampleCategories.map((category, index) => (
          <div key={index} className="glass-card p-4 text-center">
            <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mx-auto mb-3`}>
              <category.icon className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-1">{category.category}</h3>
            <p className="text-base text-gray-300 mb-2">{category.count}</p>
            <p className="text-sm text-gray-400">{category.description}</p>
          </div>
        ))}
      </div>

      {/* Sample Viewer */}
      <div className="glass-card p-5">
        <h2 className="text-3xl font-bold text-white mb-4">Sample Viewer</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="p-4 bg-white/10 rounded-lg border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-3">Image Samples</h3>
            <div className="space-y-2 text-gray-300 text-base">
              <p>• High-resolution manipulation examples</p>
              <p>• Before/after comparison views</p>
              <p>• Quality assessment annotations</p>
              <p>• Metadata and labels</p>
            </div>
          </div>
          
          <div className="p-4 bg-white/10 rounded-lg border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-3">Text Annotations</h3>
            <div className="space-y-2 text-gray-300 text-base">
              <p>• Descriptive text content</p>
              <p>• Manipulation type labels</p>
              <p>• Quality metrics</p>
              <p>• Contextual information</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default DGM4Samples;