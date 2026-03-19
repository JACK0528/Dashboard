import React from 'react';
import { Lightbulb, Target, AlertTriangle, CheckCircle, Zap, Eye } from 'lucide-react';

const DGM4PlusInnovations = () => {
  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
        {/* Header */}
        <div className="text-center">
          <div className="inline-flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg">
              <Lightbulb size={20} className="text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Key Innovations</h1>
          </div>
          <p className="text-sm text-gray-300">
            Revolutionary Advances in Global Scene Manipulation Detection
          </p>
        </div>

        {/* Innovation 1: Global Scene Inconsistencies */}
        <div className="glass-card p-3">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <Target className="mr-2 text-indigo-400" size={16} />
            1. Introduction of Global Scene Inconsistencies
          </h2>
          
          <div className="text-gray-300 text-sm mb-3">
            <p>
              Samples with foreground-background inconsistencies have been added to the dataset, representing a significant advancement in manipulation detection capabilities.
            </p>
          </div>

          <div className="bg-slate-800/50 border-2 border-dashed border-gray-600 rounded-lg p-4 text-center mb-3">
            <div className="text-gray-400 mb-2">
              <Eye size={24} className="mx-auto mb-2" />
              <p className="text-sm">Figure 1: Examples of Different Types of Manipulations</p>
              <p className="text-xs">Manipulation samples where the foreground and background do not match</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="bg-indigo-500/10 border border-indigo-400/30 rounded-lg p-3">
              <h3 className="text-sm font-bold text-indigo-300 mb-2">Before DGM4+</h3>
              <ul className="text-gray-300 space-y-1 text-xs">
                <li>• Only local manipulations detected</li>
                <li>• Limited to face/text edits</li>
                <li>• Missed global inconsistencies</li>
              </ul>
            </div>
            <div className="bg-green-500/10 border border-green-400/30 rounded-lg p-3">
              <h3 className="text-sm font-bold text-green-300 mb-2">With DGM4+</h3>
              <ul className="text-gray-300 space-y-1 text-xs">
                <li>• Global scene analysis</li>
                <li>• Foreground-background matching</li>
                <li>• Comprehensive manipulation detection</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Innovation 2: New Manipulation Types */}
        <div className="glass-card p-3">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <Zap className="mr-2 text-yellow-400" size={16} />
            2. New Manipulation Types
          </h2>
          
          <div className="text-gray-300 text-sm mb-3">
            <p>
              Three new manipulation types have been introduced, requiring models to assess not only local manipulations, like faces or text, but also the overall plausibility of the entire scene.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-3 mb-3">
            <div className="bg-red-500/10 border border-red-400/30 rounded-lg p-3">
              <h3 className="text-sm font-bold text-red-300 mb-1">FG-BG</h3>
              <p className="text-gray-300 text-xs mb-1">Foreground-Background Inconsistency</p>
              <p className="text-gray-400 text-xs">Basic global scene manipulation detection</p>
            </div>
            
            <div className="bg-orange-500/10 border border-orange-400/30 rounded-lg p-3">
              <h3 className="text-sm font-bold text-orange-300 mb-1">FG-BG+TA</h3>
              <p className="text-gray-300 text-xs mb-1">Foreground-Background + Text Attribute</p>
              <p className="text-gray-400 text-xs">Combined global and text manipulation</p>
            </div>
            
            <div className="bg-purple-500/10 border border-purple-400/30 rounded-lg p-3">
              <h3 className="text-sm font-bold text-purple-300 mb-1">FG-BG+TS</h3>
              <p className="text-gray-300 text-xs mb-1">Foreground-Background + Text Swap</p>
              <p className="text-gray-400 text-xs">Complex multi-modal manipulation</p>
            </div>
          </div>

          <div className="bg-slate-800/50 border-2 border-dashed border-gray-600 rounded-lg p-4 text-center">
            <div className="text-gray-400 mb-2">
              <Target size={24} className="mx-auto mb-2" />
              <p className="text-sm">Figure 2: Examples of New Manipulation Types</p>
              <p className="text-xs">Specific samples of the new types</p>
            </div>
          </div>
        </div>

        {/* Technical Requirements */}
        <div className="glass-card p-3">
          <h2 className="text-lg font-bold text-white mb-2 flex items-center">
            <CheckCircle className="mr-2 text-green-400" size={16} />
            Technical Requirements
          </h2>
          
          <div className="grid md:grid-cols-2 gap-3">
            <div>
              <h3 className="text-sm font-bold text-white mb-2">Model Capabilities Required</h3>
              <ul className="text-gray-300 space-y-1">
                <li className="flex items-start">
                  <CheckCircle size={16} className="text-green-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Global scene understanding and analysis</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle size={16} className="text-green-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Foreground-background consistency assessment</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle size={16} className="text-green-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Multi-modal manipulation detection</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle size={16} className="text-green-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Scene plausibility evaluation</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white mb-2">Detection Challenges</h3>
              <ul className="text-gray-300 space-y-1">
                <li className="flex items-start">
                  <AlertTriangle size={16} className="text-yellow-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Complex scene understanding</span>
                </li>
                <li className="flex items-start">
                  <AlertTriangle size={16} className="text-yellow-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Multi-scale feature analysis</span>
                </li>
                <li className="flex items-start">
                  <AlertTriangle size={16} className="text-yellow-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Context-aware manipulation detection</span>
                </li>
                <li className="flex items-start">
                  <AlertTriangle size={16} className="text-yellow-400 mr-2 mt-1 flex-shrink-0" />
                  <span>Real-time processing requirements</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DGM4PlusInnovations;
