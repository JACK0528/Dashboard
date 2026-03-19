import React from 'react';
import { Database, Image, FileText, Users, Target, Award, BookOpen, Globe, Calendar, AlertTriangle, CheckCircle } from 'lucide-react';

const DGM4Overview = () => {

  const paperInfo = {
    title: "DGM4: A Comprehensive Multimodal DeepFake Detection Dataset",
    authors: ["Gagandeep", "Samudi", "Priyanka", "Xue Li"],
    abstract: "A large-scale multimodal dataset for deepfake detection research, featuring diverse manipulation types and high-quality annotations for advancing the field of multimedia forensics.",
    keyFeatures: [
      "3,000 high-quality image-text pairs with manipulation annotations",
      "4 distinct manipulation categories (Face Swap, Face Attribute, Expression, Identity)",
      "Comprehensive metadata and quality assessments",
      "Standardized format for reproducible research"
    ]
  };

  const datasetInfo = [
    {
      icon: Database,
      title: "Dataset Size",
      value: "3,000",
      description: "Total image-text pairs",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Image,
      title: "Manipulation Types",
      value: "4",
      description: "Different manipulation categories",
      color: "from-green-500 to-teal-500"
    },
    {
      icon: FileText,
      title: "Annotations",
      value: "3,000",
      description: "Detailed manipulation labels",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Users,
      title: "Research Team",
      value: "4",
      description: "Dataset contributors",
      color: "from-orange-500 to-red-500"
    }
  ];


  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Paper Header - text only */}
        <div className="p-3 mb-2 relative">
          <div className="flex items-center justify-center mb-2">
            <div className="text-center">
              <h1 className="text-xl font-bold text-white mb-1">{paperInfo.title}</h1>
              <p className="text-gray-300 text-sm">Authors: {paperInfo.authors.join(", ")}</p>
            </div>
          </div>
          <p className="text-gray-300 text-xs leading-relaxed text-center max-w-6xl mx-auto">
            {paperInfo.abstract}
          </p>
          
        </div>

        {/* DGM4++ Extension Section */}
        <div className="glass-card p-3 mb-2">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <Target className="mr-2 text-indigo-400" size={16} />
            DGM4++ Extension
          </h2>
          
          <div className="text-gray-300 text-sm space-y-2 leading-relaxed">
            <p>
              Traditional datasets like DGM4 focus on local manipulations such as face swaps and text edits. However, in real-world misinformation, global scene inconsistencies, such as mismatched foregrounds and backgrounds, are becoming more common.
            </p>
            
            <p>
              The <span className="text-indigo-300 font-semibold">DGM4++ dataset</span> extends DGM4 by adding these global manipulation types, pushing the limits of existing detection models and improving their ability to recognize more complex media manipulations. The dataset features <span className="text-blue-300 font-semibold">high-quality professional-grade manipulation samples</span> with <span className="text-green-300 font-semibold">diverse content across multiple domains</span> and <span className="text-purple-300 font-semibold">rich annotations with detailed metadata</span>.
            </p>
          </div>
        </div>

        {/* Dataset Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
          {datasetInfo.map((info, index) => (
            <div key={index} className="glass-card p-2 relative flex items-center rounded-lg">
              <div className={`w-11 h-11 rounded-lg bg-gradient-to-r ${info.color} flex items-center justify-center -mr-0.5 flex-shrink-0`}>
                <info.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-right flex-1">
                <div className="text-lg font-bold text-white mb-0.5">{info.value}</div>
                <div className="text-xs font-semibold text-gray-300 mb-0.5">{info.title}</div>
                <div className="text-xs text-gray-400">{info.description}</div>
              </div>
            </div>
          ))}
        </div>


        {/* Research Applications */}
        <div className="glass-card p-4">
          <h2 className="text-xl font-bold text-white mb-3">Research Applications</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-white/10 rounded-xl border border-white/10">
              <h3 className="text-base font-semibold text-white mb-2">Detection Methods</h3>
              <ul className="space-y-1 text-gray-300 text-sm leading-relaxed">
                <li>• Multimodal fusion techniques</li>
                <li>• Cross-modal consistency analysis</li>
                <li>• Biometric verification systems</li>
              </ul>
            </div>
            
            <div className="p-3 bg-white/10 rounded-xl border border-white/10">
              <h3 className="text-base font-semibold text-white mb-2">Research Impact</h3>
              <ul className="space-y-1 text-gray-300 text-sm leading-relaxed">
                <li>• Benchmark for detection methods</li>
                <li>• Real-world manipulation scenarios</li>
                <li>• Open research dataset</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DGM4Overview;