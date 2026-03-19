import React from 'react';
import { Users, Globe, Calendar, MapPin } from 'lucide-react';

const DGM4Demographics = () => {
  const demographicInfo = [
    {
      category: "Dataset Composition",
      icon: Users,
      details: [
        "Total samples: 3,000",
        "Manipulation types: 4",
        "Samples per type: 750",
        "Annotation coverage: 100%"
      ],
      color: "from-blue-500 to-cyan-500"
    },
    {
      category: "Geographic Distribution",
      icon: Globe,
      details: [
        "Global dataset coverage",
        "Diverse cultural contexts",
        "Multiple language support",
        "Cross-cultural validation"
      ],
      color: "from-green-500 to-teal-500"
    },
    {
      category: "Temporal Coverage",
      icon: Calendar,
      details: [
        "Collection period: 2023-2024",
        "Recent manipulation techniques",
        "Contemporary content styles",
        "Up-to-date annotations"
      ],
      color: "from-purple-500 to-pink-500"
    },
    {
      category: "Content Diversity",
      icon: MapPin,
      details: [
        "Multiple content domains",
        "Various manipulation scenarios",
        "Diverse image contexts",
        "Comprehensive text types"
      ],
      color: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header */}
      <div className="text-center mb-1">
        <div className="flex items-center justify-center mb-0">
          <h1 className="text-2xl font-bold text-white">DGM4 Demographics</h1>
        </div>
        <p className="text-gray-300 text-base">
          Demographic and statistical information about DGM4 dataset
        </p>
      </div>

      {/* Demographic Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 mb-3">
        {demographicInfo.map((info, index) => (
          <div key={index} className="glass-card p-2">
            <div className="flex items-center mb-1">
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${info.color} flex items-center justify-center mr-4`}>
                <info.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white mb-0">{info.category}</h3>
              </div>
            </div>
            
            <div className="space-y-0.5">
              {info.details.map((detail, idx) => (
                <div key={idx} className="flex items-start">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mr-2 mt-2 flex-shrink-0"></span>
                  <span className="text-gray-300 text-sm">{detail}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Dataset Statistics */}
      <div className="glass-card p-5">
        <h2 className="text-2xl font-bold text-white mb-3">Dataset Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="text-center p-4 bg-white/10 rounded-xl border border-white/10">
            <Users className="w-10 h-10 text-blue-400 mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-white mb-1">Sample Distribution</h3>
            <p className="text-gray-300 text-base">Equal distribution across manipulation types</p>
          </div>
          
          <div className="text-center p-4 bg-white/10 rounded-xl border border-white/10">
            <Globe className="w-10 h-10 text-green-400 mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-white mb-1">Global Coverage</h3>
            <p className="text-gray-300 text-base">Diverse geographic and cultural representation</p>
          </div>
          
          <div className="text-center p-4 bg-white/10 rounded-xl border border-white/10">
            <Calendar className="w-10 h-10 text-purple-400 mx-auto mb-2" />
            <h3 className="text-lg font-semibold text-white mb-1">Temporal Range</h3>
            <p className="text-gray-300 text-base">Recent collection with contemporary content</p>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default DGM4Demographics;