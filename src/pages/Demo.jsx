import React, { useState } from 'react';
import { Upload, Image, FileText, Play, AlertTriangle, CheckCircle, Clock, BarChart3 } from 'lucide-react';

const Demo = () => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setResults(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile && !textInput.trim()) return;
    
    setIsAnalyzing(true);
    setResults(null);
    
    try {
      // Create FormData to send files and data
      const formData = new FormData();
      if (selectedFile) {
        formData.append('image', selectedFile);
      }
      if (textInput.trim()) {
        formData.append('text', textInput);
      }
      
      // Execute full pipeline per README requirements (HyperStyle → StyleCLIP → align → HAMMER)
      const apiEndpoint = 'http://localhost:5001/api/full-pipeline-analyze';
      
      // Call API
      const response = await fetch(apiEndpoint, {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error('Analysis request failed');
      }
      
      const analysisResults = await response.json();
      
      // If full pipeline result, extract processed image analysis as main display
      // This shows the result after preprocessing (per README requirements)
      if (analysisResults.processed_analysis && !analysisResults.error) {
        // Use processed image result as main display but keep original format
        setResults({
          ...analysisResults.processed_analysis,
          // Keep full pipeline comparison info (can be used in background if needed, but not displayed)
          _full_pipeline_comparison: analysisResults.comparison,
          _original_analysis: analysisResults.original_analysis
        });
      } else {
        setResults(analysisResults);
      }
    } catch (error) {
      console.error('Analysis error:', error);
      // Show error message if API call failed
      setResults({
        error: true,
        message: 'Analysis failed. Please try again.'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getScoreColor = (score) => {
    if (score < 30) return 'text-green-400';
    if (score < 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRecommendationStyle = (recommendation) => {
    return recommendation === 'suspicious' 
      ? 'bg-red-500/20 text-red-300 border-red-400/30'
      : 'bg-green-500/20 text-green-300 border-green-400/30';
  };

  return (
    <div className="max-w-6xl mx-auto p-6 h-[calc(100vh-8rem)] overflow-y-auto">
      {/* Header Section without Border */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-white mb-4">Demo</h1>
        <p className="text-gray-300 text-lg">
          Upload images and text to experience HAMMER multimodal disinformation detection capabilities
        </p>
      </div>



      {/* Input Section */}
      <div className="mx-auto h-full">
        <div className="p-8 glass-card border border-white/10 rounded-xl shadow-lg h-full overflow-y-auto">
          {/* Section Title */}
          <div className="text-center pb-3 border-b border-white/20 mb-3">
            <h2 className="text-2xl font-bold text-white">HAMMER Result Guide</h2>
            <p className="text-gray-400 text-sm mt-2">Understanding the analysis results</p>
          </div>
          
          {/* Step 1: Image Upload */}
          <div className="p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                <span className="text-white text-sm font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold text-white flex items-center">
                <Image className="mr-2" size={20} />
                Image Upload
              </h3>
            </div>
            <div className="border-2 border-dashed border-gray-400 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
                id="file-upload"
              />
              <label htmlFor="file-upload" className="cursor-pointer">
                <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-300 mb-2">
                  {selectedFile ? selectedFile.name : 'Click to upload image file'}
                </p>
                <p className="text-sm text-gray-500">
                  Supports JPG, PNG, GIF formats
                </p>
              </label>
            </div>
            {selectedFile && (
              <div className="mt-4 p-3 bg-blue-500/20 rounded-lg border border-blue-400/30">
                <p className="text-blue-300 text-sm">
                  ✓ File selected: {selectedFile.name}
                </p>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="border-t border-white/20 mx-6"></div>

          {/* Step 2: Text Input */}
          <div className="p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                <span className="text-white text-sm font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold text-white flex items-center">
                <FileText className="mr-2" size={20} />
                Text Input
              </h3>
            </div>
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Please enter relevant text content..."
              className="w-full h-48 bg-white/10 border border-white/20 rounded-lg p-4 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 resize-none"
            />
          </div>

          {/* Divider */}
          <div className="border-t border-white/20 mx-6"></div>

          {/* Step 3: Analyze Button */}
          <div className="p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
                <span className="text-white text-sm font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold text-white flex items-center">
                <Play className="mr-2" size={20} />
                Start Analysis
              </h3>
            </div>
            <button
              onClick={handleAnalyze}
              disabled={!selectedFile || !textInput.trim() || isAnalyzing}
              className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed py-4 rounded-lg border border-white/20 hover:border-blue-400 transition-colors"
            >
              {isAnalyzing ? (
                <>
                  <Clock size={20} />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <Play size={20} />
                  <span>Start Analysis</span>
                </>
              )}
            </button>
          </div>
        </div>


      </div>

      {/* Step 4: Results Section */}
      <div className="max-w-6xl mx-auto mt-8">
        <div className="space-y-6">
          {/* Step 4 Header */}
          <div className="flex items-center justify-center mb-6">
            <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mr-3">
              <span className="text-white text-sm font-bold">4</span>
            </div>
            <h3 className="text-xl font-semibold text-white flex items-center">
              <BarChart3 className="mr-2" size={20} />
              View Results
            </h3>
          </div>
          {isAnalyzing && (
            <div className="max-w-6xl mx-auto">
              <div className="glass-card p-8 text-center border border-blue-400/30 rounded-xl shadow-lg">
                <BarChart3 className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Analyzing...</h3>
                <p className="text-gray-300">HAMMER model is processing your data</p>
              </div>
            </div>
          )}

          {results && !results.error && (
            <div className="max-w-6xl mx-auto">
              <div className="space-y-6">
                {/* Results Container */}
                <div className="glass-card p-8 border border-white/10 rounded-xl shadow-lg">
                  {/* Results Header */}
                  <div className="text-center pb-3 border-b border-white/20 mb-3">
                    <h4 className="text-xl font-bold text-white mb-2">HAMMER Result Guide</h4>
                    <p className="text-gray-400 text-sm">Understanding the analysis results</p>
                  </div>
                  
                  {/* Responsive column layout [1, 3] */}
                  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Image area */}
                    <div className="lg:col-span-1">
                      <div className="bg-white/5 rounded-xl p-6 border border-white/10 shadow-lg">
                        <h4 className="text-lg font-semibold text-white mb-4 text-center">Uploaded Image</h4>
                        {selectedFile ? (
                          <img 
                            src={URL.createObjectURL(selectedFile)} 
                            alt="Uploaded image"
                            className="w-full h-64 object-cover rounded-lg border border-white/20 shadow-md"
                          />
                        ) : (
                          <div className="w-full h-64 flex items-center justify-center text-white/50 text-lg border border-white/20 rounded-lg">
                            No image
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {/* Analysis results area */}
                    <div className="lg:col-span-3">
                      <div className="bg-white/5 rounded-xl p-6 border border-white/10 shadow-lg">
                        <h4 className="text-lg font-semibold text-white mb-4">HAMMER Result Guide</h4>
                        
                        {/* Results Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {/* Text Input */}
                          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                            <div className="text-white font-semibold mb-2">Text Input:</div>
                            <div className="text-gray-300 text-sm">{textInput || 'No text input'}</div>
                          </div>
                          
                          {/* Prediction */}
                          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                            <div className="text-white font-semibold mb-2">Prediction:</div>
                            <div className={`text-lg font-bold ${results.is_manipulated ? 'text-red-400' : 'text-green-400'}`}>
                              {results.is_manipulated ? 'MANIPULATED' : 'REAL'}
                            </div>
                          </div>
                          
                          {/* Manipulation Probability */}
                          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                            <div className="text-white font-semibold mb-2">Manipulation Probability:</div>
                            <div className="text-gray-300">{(results.manipulation_prob || 0).toFixed(4)}</div>
                          </div>
                          
                          {/* IOU Score */}
                          <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                            <div className="text-white font-semibold mb-2">IOU Score:</div>
                            <div className="text-gray-300">{results.iou_score !== null && results.iou_score !== undefined ? results.iou_score.toFixed(4) : 'None'}</div>
                          </div>
                        </div>
                        
                        {/* Types Section */}
                        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-white font-semibold mb-3">Manipulation Types:</div>
                          <div className="text-gray-300">
                            {(results.manipulation_types && results.manipulation_types.length > 0) ? 
                              results.manipulation_types.join(', ') : 'None detected'}
                          </div>
                        </div>
                        
                        {/* Type Confidences */}
                        <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-white font-semibold mb-3">Type Confidences:</div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            {results.type_confidences ? 
                              Object.entries(results.type_confidences).map(([k, v]) => (
                                <div key={k} className="text-sm">
                                  <span className="text-gray-400">{k}:</span>
                                  <span className="text-gray-300 ml-1">{v.toFixed(2)}</span>
                                </div>
                              )) : 
                              <div className="text-gray-300">None available</div>
                            }
                          </div>
                        </div>
                        
                        {/* Token Scores */}
                        <div className="mt-4 p-4 bg-white/5 rounded-lg border border-white/10">
                          <div className="text-white font-semibold mb-3">Token Scores:</div>
                          <div className="text-gray-300 text-sm">
                            {results.token_scores && Object.keys(results.token_scores).length > 0 ? 
                              Object.entries(results.token_scores).map(([k, v]) => `${k}: ${v.toFixed(2)}`).join(', ') : 
                              'None available'
                            }
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}


          {!isAnalyzing && !results && (
            <div className="max-w-6xl mx-auto">
              <div className="glass-card p-8 text-center border border-white/10 rounded-xl shadow-lg">
                <BarChart3 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-400 mb-2">Waiting for Analysis</h3>
                <p className="text-gray-500">
                  Please upload an image or enter text, then click "Start Analysis"
                </p>
              </div>
            </div>
          )}
          
          {/* HAMMER Result Guide - Always Visible */}
          <div className="max-w-6xl mx-auto">
            <div className="glass-card p-8 border border-white/10 rounded-xl shadow-lg">
              <div className="text-center pb-3 border-b border-white/20 mb-3">
                <h4 className="text-xl font-bold text-white">HAMMER Result Guide</h4>
                <p className="text-gray-400 text-sm mt-2">Understanding the analysis results</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300">Prediction</strong>
                    <p className="text-gray-300 mt-1">System's judgment: REAL or FAKE.</p>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300">Manipulation Probability</strong>
                    <p className="text-gray-300 mt-1">Value between 0 and 1. The higher, the more likely manipulated.</p>
                    <ul className="text-gray-400 mt-1 ml-4">
                      <li>• &lt;0.3 → likely authentic</li>
                      <li>• &gt;0.7 → likely manipulated</li>
                      <li>• 0.4–0.6 → uncertain, needs fact-checking</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300">Types</strong>
                    <p className="text-gray-300 mt-1">The suspected manipulation method:</p>
                    <ul className="text-gray-400 mt-1 ml-4">
                      <li>• face_swap → swapped faces</li>
                      <li>• face_attribute → changed facial traits</li>
                      <li>• text_swap → replaced or rewritten text</li>
                      <li>• text_attribute → altered text</li>
                    </ul>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300">IOU</strong>
                    <p className="text-gray-300 mt-1">Measures how well the detected suspicious area matches the reference.</p>
                    <ul className="text-gray-400 mt-1 ml-4">
                      <li>• Higher = more reliable detection</li>
                      <li>• Around 0.5 = medium confidence</li>
                    </ul>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300">Type Confidences</strong>
                    <p className="text-gray-300 mt-1">Likelihood for each manipulation type. Higher = more suspicious.</p>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300">Token Scores</strong>
                    <p className="text-gray-300 mt-1">How strongly your input text matches the analyzed content.</p>
                    <p className="text-gray-400 mt-1">Higher = more relevant</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Demo;