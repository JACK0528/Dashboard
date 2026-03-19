import React, { useState, useRef, useEffect } from 'react';
import { 
  Play, Shield, Brain, Zap, ArrowRight, CheckCircle, Users, Award, 
  Upload, Image, FileText, Clock, AlertTriangle, BarChart3, 
  Layers, Settings, Target, Eye, TrendingUp, XCircle, 
  Search, Database, Lightbulb, Network, Monitor, Cpu, Globe, Lock, Download, RefreshCw, Info
} from 'lucide-react';
import MethodImprovements from './MethodImprovements';
import MethodImprovements1 from './MethodImprovements1';
import MethodImprovements2 from './MethodImprovements2';
import ReverseImageSearch from './ReverseImageSearch';
import ForegroundBackgroundConsistency from './ForegroundBackgroundConsistency';
import ModelOverview from './ModelOverview';
import ModelTechnical from './ModelTechnical';
import ModelFindings from './ModelFindings';
import ArchitectureFlow from './ArchitectureFlow';
import ArchitectureComponents from './ArchitectureComponents';
import ArchitectureImplementation from './ArchitectureImplementation';
import ResultsPerformance from './ResultsPerformance';
import ResultsExperiments from './ResultsExperiments';
import ResultsAnalysis from './ResultsAnalysis';
import HammerAlgorithm from './HammerAlgorithm';
import HammerArchitecture from './HammerArchitecture';
import HammerTraining from './HammerTraining';
import HammerMathematics from './HammerMathematics';
import HammerPerformance from './HammerPerformance';
import HammerImplementation from './HammerImplementation';
import HammerResearch from './HammerResearch';
import DGM4Overview from './DGM4Overview';
import DGM4Samples from './DGM4Samples';
import DGM4Statistics from './DGM4Statistics';
import DGM4Usage from './DGM4Usage';
import DGM4ManipulationTypes from './DGM4ManipulationTypes';
import DGM4ManipulationTypes1 from './DGM4ManipulationTypes1';
import DGM4ManipulationTypes2 from './DGM4ManipulationTypes2';
import DGM4QualityMetrics from './DGM4QualityMetrics';
import DGM4Demographics from './DGM4Demographics';
import DGM4PlusGlobalScene from './DGM4PlusGlobalScene';
import DGM4PlusManipulationTypes from './DGM4PlusManipulationTypes';
import DGM4PlusQuality from './DGM4PlusQuality';
import SGSOverview from './SGSOverview';
import SGSMethod from './SGSMethod';
import SGSIntegration from './SGSIntegration';
import SGSResults from './SGSResults';
import HammerHome from './HammerHome';

// Import actual images for the Model section
import figure0 from '../assets/images/figure0.png';
import figure1 from '../assets/images/figure1.png';
import figure2 from '../assets/images/figure2.png';
import figure3 from '../assets/images/figure3.png';
import figure4 from '../assets/images/figure4.png';
import figure5 from '../assets/images/figure5.png';
import figure6 from '../assets/images/figure6.png';

const Home = ({ activeTab, setActiveTab }) => {
  // activeTab and setActiveTab are now passed as props from Layout

  const features = [
    {
      icon: Brain,
      title: 'Multimodal Detection',
      description: 'Combines image and text information for more accurate disinformation identification',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'Deep Learning',
      description: 'Based on advanced Transformer architecture for high-precision detection',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Zap,
      title: 'Real-time Processing',
      description: 'Fast response, supports batch processing and real-time detection',
      color: 'from-green-500 to-teal-500'
    }
  ];

  const stats = [
    { label: 'Detection Accuracy', value: '94.2%', icon: Award },
    { label: 'Processing Speed', value: '<2s', icon: Zap },
    { label: 'Supported Formats', value: '10+', icon: CheckCircle },
    { label: 'Research Team', value: 'UQ', icon: Users }
  ];

  // Modal state for videos
  const [showGuidance, setShowGuidance] = useState(false);
  const [showIntroduction, setShowIntroduction] = useState(false);
  const [showArchitecture, setShowArchitecture] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiAbortController, setAiAbortController] = useState(null);
  const [initialPrompt, setInitialPrompt] = useState('');
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatting, setIsChatting] = useState(false);
  const aiAnalysisStartedRef = useRef(false);
  const videoRef = useRef(null);
  const introductionVideoRef = useRef(null);
  const architectureVideoRef = useRef(null);
  const chatScrollRef = useRef(null);

  useEffect(() => {
    if (showGuidance && videoRef && videoRef.current) {
      try {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      } catch {}
    }
  }, [showGuidance]);

  useEffect(() => {
    if (showIntroduction && introductionVideoRef && introductionVideoRef.current) {
      try {
        introductionVideoRef.current.currentTime = 0;
        introductionVideoRef.current.play().catch(() => {});
      } catch {}
    }
  }, [showIntroduction]);

  useEffect(() => {
    if (showArchitecture && architectureVideoRef && architectureVideoRef.current) {
      try {
        architectureVideoRef.current.currentTime = 0;
        architectureVideoRef.current.play().catch(() => {});
      } catch {}
    }
  }, [showArchitecture]);

  const techStack = [
    'PyTorch', 'Transformers', 'StyleCLIP', 'HyperStyle', 
    'Restormer', 'Real-ESRGAN', 'SAM', 'CLIP'
  ];

  // Demo state
  const [selectedFile, setSelectedFile] = useState(null);
  const [textInput, setTextInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analyzeCooldown, setAnalyzeCooldown] = useState(0);
  const [results, setResults] = useState(null);
  // Clear and force remount file input to allow re-selecting the same file after Restart
  const fileInputRef = useRef(null);
  const [fileInputKey, setFileInputKey] = useState(0);


  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setSelectedFile(file);
      setResults(null);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedFile && !textInput.trim()) return;
    if (analyzeCooldown > 0) return;
    
    // Reset previous analysis state so new results will trigger a fresh, single AI analysis
    setResults(null);
    aiAnalysisStartedRef.current = false;
    setIsAnalyzing(true);
    
    try {
      const formData = new FormData();
      if (selectedFile) {
        formData.append('image', selectedFile);
      }
      if (textInput.trim()) {
        formData.append('text', textInput);
      }
      
      const response = await fetch('http://localhost:5001/api/hammer-analyze', {
        method: 'POST',
        body: formData
      });
      
      if (!response.ok) {
        throw new Error('Analysis request failed');
      }
      
      const analysisResults = await response.json();
      setResults(analysisResults);
    } catch (error) {
      console.error('Analysis error:', error);
      setResults({
        error: true,
        message: 'Analysis failed. Please try again.'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAiAnalysis = async () => {
    if (!results || results.error) return;
    
    setIsAiAnalyzing(true);
    setAiAnalysis(null);
    setChatMessages([]);
    
    try {
      // Create an interruptible request controller
      const controller = new AbortController();
      setAiAbortController(controller);
      // Build analysis data
      const analysisData = {
        prediction: results.is_manipulated ? 'MANIPULATED' : 'REAL',
        manipulation_probability: results.manipulation_prob || 0,
        iou_score: results.iou_score,
        manipulation_types: results.manipulation_types || [],
        type_confidences: results.type_confidences || {},
        token_scores: results.token_scores || {},
        text_input: textInput
      };

      // Detect IOU special cases
      let iouStatus = '';
      let iouDisplay = '';
      if (analysisData.iou_score === null || analysisData.iou_score === undefined) {
        iouStatus = 'IOU is not available (None). This means the model could not calculate the intersection-over-union score, possibly because no specific manipulation regions were detected or the detection confidence is insufficient.';
        iouDisplay = 'N/A (Not Available)';
      } else if (isNaN(analysisData.iou_score)) {
        iouStatus = 'IOU is NaN (Not a Number). This indicates an error in the calculation, possibly due to invalid input or processing failure.';
        iouDisplay = 'NaN (Calculation Error)';
      } else if (analysisData.iou_score === 0) {
        iouStatus = 'IOU is 0. This means there is no overlap between predicted and ground truth manipulation regions, indicating either no manipulation was detected or the detected regions do not match the actual manipulation areas.';
        iouDisplay = '0.0% (No Overlap)';
      } else if (analysisData.iou_score < 0) {
        iouStatus = 'IOU is negative, which is unusual and may indicate a calculation error or invalid result.';
        iouDisplay = `${(analysisData.iou_score * 100).toFixed(1)}% (Negative - Invalid)`;
      } else {
        iouDisplay = `${(analysisData.iou_score * 100).toFixed(1)}%`;
      }

      // Build Gemini API request
      const prompt = `Analyze these HAMMER detection results in simple terms:

1. Prediction: ${analysisData.prediction}
2. Manipulation Probability: ${(analysisData.manipulation_probability * 100).toFixed(1)}%
3. IOU Score: ${iouDisplay}${iouStatus ? '\n   IMPORTANT: ' + iouStatus : ''}
4. Manipulation Types: ${analysisData.manipulation_types.join(', ') || 'None'}
5. Type Confidences: ${Object.entries(analysisData.type_confidences).map(([type, conf]) => `${type}: ${(conf * 100).toFixed(1)}%`).join(', ') || 'None'}
6. Token Scores: ${Object.entries(analysisData.token_scores).map(([token, score]) => `"${token}": ${(score * 100).toFixed(1)}%`).join(', ') || 'None'}
Input Text: "${analysisData.text_input}"

Please analyze using this structure:
1. **Summary**: What did HAMMER detect overall?
2. **Analysis**: Explain each of the 6 parameters in simple terms. **IMPORTANT: You must highlight the core analysis data and key numbers using bold text (e.g., **94.2%**, **MANIPULATED**).**
   - Prediction: What does this mean?
   - Manipulation Probability: How confident is the detection?
   - IOU Score: ${iouStatus ? '**SPECIAL CASE**: ' + iouStatus + ' Explain what this means for the user.' : 'What does this tell us about the overlap between predicted and actual manipulation regions?'}
   - Manipulation Types: What specific changes were detected?
   - Type Confidences: How sure is it about each type?
   - Token Scores: Which words seem suspicious?
3. **Conclusion**: What should the user do based on these results?

Use everyday language, avoid technical terms. STRICTLY limit to 200 words maximum.`;

      setInitialPrompt(prompt);

      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyD1CxVXQO99ySdvu7XpT1FDwFxwyHSZXJ4', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: prompt
            }]
          }]
        })
      });

      const data = await response.json();

      if (!response.ok) {
        const msg = data?.error?.message || data?.error?.status || `HTTP ${response.status}`;
        if (response.status === 429) {
          setAiAnalysis('Too many requests (429). Please wait a bit before trying again.');
          // Cooldown removed for demo UX – no enforced waiting time
        } else if (response.status === 403 || response.status === 401) {
          setAiAnalysis('API key is invalid or not authorized. Please verify your key and quota.');
        } else {
          setAiAnalysis(`AI API error: ${msg}`);
        }
        return;
      }

      if (data.candidates && data.candidates[0] && data.candidates[0].content) {
        setAiAnalysis(data.candidates[0].content.parts[0].text);
      } else {
        const msg = data?.error?.message || 'No valid response content';
        setAiAnalysis(`AI analysis failed: ${msg}`);
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        // Aborted intentionally, no user-facing error
      } else {
        console.error('AI Analysis failed:', error);
        setAiAnalysis('AI analysis is temporarily unavailable. Please check your network connection or try again later.');
      }
    } finally {
      setIsAiAnalyzing(false);
      setAiAbortController(null);
      // Allow the next new results to trigger auto analysis
      aiAnalysisStartedRef.current = false;
    }
  };

  useEffect(() => {
    // Prevent duplicate AI analysis triggers for the same results in React StrictMode (can cause 429)
    if (!results || results.error) return;
    if (isAiAnalyzing || aiAnalysis) return;
    if (aiAnalysisStartedRef.current) return;

    aiAnalysisStartedRef.current = true;
    handleAiAnalysis();
  }, [results, isAiAnalyzing, aiAnalysis]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatMessages, isChatting]);

  // Analyze button cooldown countdown
  useEffect(() => {
    if (analyzeCooldown <= 0) return;
    const timer = setInterval(() => {
      setAnalyzeCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [analyzeCooldown]);

  // Generic method to send a chat message (reused by input box and result cards)
  const sendChatMessage = async (messageText) => {
    if (!messageText.trim() || isChatting) return;
    
    const userMessage = { role: 'user', content: messageText };
    setChatMessages(prev => [...prev, userMessage]);
    setIsChatting(true);
    
    try {
      // Build chat history: use the initial auto-analysis as context; keep only recent turns to avoid oversized requests
      const baseUserPrompt = initialPrompt || 'You are analyzing previous HAMMER demo results.';
      const baseModelReply = aiAnalysis || 'Here is my initial analysis of the HAMMER demo results.';

      const historyMessages = chatMessages.slice(-6).map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      const history = [
        { role: 'user', parts: [{ text: baseUserPrompt }] },
        { role: 'model', parts: [{ text: baseModelReply }] },
        ...historyMessages,
        { role: 'user', parts: [{ text: messageText }] }
      ];

      const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyD1CxVXQO99ySdvu7XpT1FDwFxwyHSZXJ4', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: history })
      });

      const data = await response.json();
      if (!response.ok) {
        const msg = data?.error?.message || data?.error?.status || `HTTP ${response.status}`;
        let friendly = `Chat API error: ${msg}`;
        if (response.status === 429) {
          friendly = 'Too many requests to AI chat. Please wait a bit (about 1 minute) before sending another message.';
        } else if (response.status === 401 || response.status === 403) {
          friendly = 'AI chat is not authorized. Please check the API key and permissions.';
        }
        setChatMessages(prev => [...prev, { role: 'model', content: friendly }]);
        return;
      }

      if (data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts?.[0]?.text) {
        setChatMessages(prev => [...prev, { role: 'model', content: data.candidates[0].content.parts[0].text }]);
      } else {
        setChatMessages(prev => [...prev, { role: 'model', content: 'Chat failed: AI did not return any valid content.' }]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setChatMessages(prev => [...prev, { role: 'model', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setIsChatting(false);
    }
  };

  // Build a focused analysis prompt for a single metric
  const buildAspectMessage = (title, value) =>
    `Please provide a precise, focused analysis of the following HAMMER demo result aspect.\n` +
    `Aspect: ${title}\n` +
    `Value: ${value}\n` +
    `Explain what this means, how it influences the overall REAL/MANIPULATED judgement, and any important caveats. Do NOT restate all other metrics, only interpret this aspect in the context of the existing result.`;

  const handleSendMessage = async () => {
    if (!chatInput.trim() || isChatting) return;
    const text = chatInput;
    setChatInput('');
    await sendChatMessage(text);
  };

  const renderHighlightedText = (text) => {
    if (!text) return null;
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <span key={index} className="text-green-400 font-bold">{part.slice(2, -2)}</span>;
      }
      return part;
    });
  };


  const getScoreColor = (score) => {
    if (score < 30) return 'text-green-400';
    if (score < 70) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getRecommendation = (score) => {
    return score >= 60 ? 'suspicious' : 'authentic';
  };

  const tabs = [
    { id: 'home', label: 'Home', icon: Brain },
    { id: 'demo', label: 'Demo', icon: Play },
    { id: 'model', label: 'Model', icon: Settings },
    { id: 'architecture', label: 'Architecture', icon: Layers },
    { id: 'results', label: 'Results', icon: BarChart3 }
  ];

  const renderHomeContent = () => (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Hero Section */}
      <section className="text-center py-8">
        <div>
          <h1 className="text-4xl font-bold text-white mb-4">
            DGM4++ & SGS
          </h1>
          <p className="text-lg text-gray-300 mb-4 font-medium max-w-4xl mx-auto">
            Extended multimodal dataset and segmentation-guided scoring for comprehensive global scene inconsistency detection
          </p>
          <p className="text-base text-gray-400 mb-8 leading-relaxed max-w-4xl mx-auto">
            DGM4++ introduces global scene inconsistencies to evaluate model reasoning, while SGS enhances HAMMER with region-aware coherence for advanced manipulation detection
          </p>
          
          {/* Main CTA Buttons - Horizontal Layout */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-6">
            <button
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowIntroduction(true); }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center w-40"
            >
              <span>Introduction</span>
            </button>
            
            <button 
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowArchitecture(true); }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center w-40"
            >
              <span>Architecture</span>
            </button>
            
            <button
              type="button"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); setShowGuidance(true); }}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center w-40"
            >
              <span>Guidance</span>
            </button>
            
            <button 
              onClick={() => setActiveTab('demo')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg text-base transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center justify-center w-40"
            >
              <span>Experience</span>
            </button>
          </div>
        </div>
      </section>

      {/* DGM4++ and SGS Sections - Side by Side */}
      <section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* DGM4++ Section */}
          <div className="glass-card p-4 border border-white/10 rounded-xl shadow-lg">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-orange-500 to-red-500 flex items-center justify-center mr-3">
                <Database className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white mb-1">
                  🧩 DGM4++: Global Scene Inconsistency Dataset
                </h2>
                <p className="text-gray-300 text-xs">
                  Extended multimodal dataset for comprehensive scene reasoning evaluation
                </p>
              </div>
            </div>
            
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
                <Target className="w-4 h-4 mr-2 text-orange-400" />
                Purpose
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Introduces <span className="text-orange-300 font-semibold">global scene inconsistencies</span> to evaluate <span className="text-orange-300 font-semibold">model reasoning</span> on image-text forgeries.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
                <Settings className="w-4 h-4 mr-2 text-blue-400" />
                Functions
              </h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                  <span className="text-orange-300 font-semibold">Foreground–background inconsistency detection</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                  <span className="text-orange-300 font-semibold">5,000 high-quality news-style samples</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-orange-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                  <span className="text-orange-300 font-semibold">Strict filtering and quality control</span>
                </li>
              </ul>
            </div>
          </div>

          {/* SGS Section */}
          <div className="glass-card p-4 border border-white/10 rounded-xl shadow-lg">
            <div className="flex items-center mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-r from-green-500 to-teal-500 flex items-center justify-center mr-3">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white mb-1">
                  🔧 SGS: Segmentation-Guided Scoring Module
                </h2>
                <p className="text-gray-300 text-xs">
                  Enhanced HAMMER with region-aware coherence for global inconsistency detection
                </p>
              </div>
            </div>
            
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
                <Target className="w-4 h-4 mr-2 text-green-400" />
                Purpose
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                Enhances HAMMER with <span className="text-green-300 font-semibold">region-aware coherence</span> for <span className="text-green-300 font-semibold">global inconsistency detection</span>.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white mb-2 flex items-center">
                <Settings className="w-4 h-4 mr-2 text-blue-400" />
                Functions
              </h3>
              <ul className="space-y-1 text-gray-300 text-sm">
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                  <span className="text-green-300 font-semibold">Segmentation-guided foreground–background separation</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                  <span className="text-green-300 font-semibold">Region-aware semantic consistency scoring</span>
                </li>
                <li className="flex items-start">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                  <span className="text-green-300 font-semibold">Plug-and-play enhancement for HAMMER</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );

  const renderDemoContent = () => (
    <div className="space-y-4 p-2 min-h-0 flex flex-col">
      {/* Main Demo Layout - Left: Steps 1-4, Right: Results & Guide */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Left Side: Steps 1-4 and Results */}
        <div className="flex flex-col h-full">
          {/* Steps 1-4 or Results Display */}
          {results && !results.error ? (
            <div className="glass-card p-3 border border-white/10 rounded-xl shadow-lg h-[680px] overflow-y-auto flex flex-col">
              {/* Results Header */}
              <div className="relative text-center pb-3 border-b border-white/20 mb-3">
                <h4 className="text-sm font-bold text-white mb-2">HAMMER Prediction Viewer</h4>
                <p className="text-gray-400 text-xs">Analysis Results</p>
              </div>
              
              {/* Responsive column layout [1, 3] */}
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
                {/* Image area */}
                <div className="lg:col-span-1">
                  <div className="bg-white/5 rounded-xl p-2 border border-white/10 shadow-lg">
                    <h4 className="text-xs font-semibold text-white mb-1 text-center">Uploaded Image</h4>
                    {selectedFile ? (
                      <img 
                        src={URL.createObjectURL(selectedFile)} 
                        alt="Uploaded image"
                        className="w-full h-32 object-cover rounded-lg border border-white/20 shadow-md"
                      />
                    ) : (
                      <div className="w-full h-32 flex items-center justify-center text-white/50 text-sm border border-white/20 rounded-lg">
                        No image
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Analysis results area */}
                <div className="lg:col-span-3">
                  <div className="bg-white/5 rounded-xl p-3 border border-white/10 shadow-lg">
                    <h4 className="text-sm font-semibold text-white mb-2">Analysis Results</h4>
                    
                    {/* Results - Each parameter on separate line */}
                    {results && !isAnalyzing && aiAnalysis && (
                      <p className="text-[10px] text-gray-400 mb-2">
                        Tip: Click any result card to send that specific metric to the AI and get a focused explanation of it.
                      </p>
                    )}
                    <div className="space-y-3">
                      {/* Text Input */}
                      <div
                        className={`p-3 bg-white/5 rounded-lg border border-white/10 ${results && !isAnalyzing && aiAnalysis ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                        onClick={results && !isAnalyzing && aiAnalysis ? () => sendChatMessage(buildAspectMessage('Text Input', textInput || 'No text input')) : undefined}
                      >
                        <div className="flex items-center">
                          <span className="text-white font-semibold text-sm">Text Input:</span>
                          <span className="text-gray-300 text-sm ml-2">{textInput || 'No text input'}</span>
                        </div>
                      </div>
                      
                      {/* Prediction */}
                      <div
                        className={`p-3 bg-white/5 rounded-lg border border-white/10 ${results && !isAnalyzing && aiAnalysis ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                        onClick={results && !isAnalyzing && aiAnalysis ? () => sendChatMessage(buildAspectMessage('Prediction', results.is_manipulated ? 'MANIPULATED' : 'REAL')) : undefined}
                      >
                        <div className="flex items-center">
                          <span className="text-white font-semibold text-sm">Prediction:</span>
                          <span className={`text-sm font-bold ml-2 ${results.is_manipulated ? 'text-red-400' : 'text-green-400'}`}>
                            {results.is_manipulated ? 'MANIPULATED' : 'REAL'}
                          </span>
                        </div>
                      </div>
                      
                      {/* Manipulation Probability */}
                      <div
                        className={`p-3 bg-white/5 rounded-lg border border-white/10 ${results && !isAnalyzing && aiAnalysis ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                        onClick={results && !isAnalyzing && aiAnalysis ? () => sendChatMessage(buildAspectMessage('Manipulation Probability', (results.manipulation_prob || 0).toFixed(4))) : undefined}
                      >
                        <div className="flex items-center">
                          <span className="text-white font-semibold text-sm">Manipulation Probability:</span>
                          <span className="text-gray-300 text-sm ml-2">{(results.manipulation_prob || 0).toFixed(4)}</span>
                        </div>
                      </div>
                      
                      {/* IOU Score (only if present) */}
                      <div
                        className={`p-3 bg-white/5 rounded-lg border border-white/10 ${results && !isAnalyzing && aiAnalysis ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                        onClick={results && !isAnalyzing && aiAnalysis ? () => sendChatMessage(buildAspectMessage('IOU Score', results.iou_score != null ? results.iou_score.toFixed(4) : 'None')) : undefined}
                      >
                        <div className="flex items-center">
                          <span className="text-white font-semibold text-sm">IOU Score:</span>
                          <span className="text-gray-300 text-sm ml-2">{results.iou_score != null ? results.iou_score.toFixed(4) : 'None'}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Types Section */}
                    <div
                      className={`mt-3 p-3 bg-white/5 rounded-lg border border-white/10 ${results && !isAnalyzing && aiAnalysis ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                      onClick={results && !isAnalyzing && aiAnalysis ? () => {
                        const value = (results.manipulation_types && results.manipulation_types.length > 0)
                          ? results.manipulation_types.join(', ')
                          : 'None detected';
                        sendChatMessage(buildAspectMessage('Manipulation Types', value));
                      } : undefined}
                    >
                      <div className="flex items-center">
                        <span className="text-white font-semibold text-sm">Manipulation Types:</span>
                        <span className="text-gray-300 text-sm ml-2">
                          {(results.manipulation_types && results.manipulation_types.length > 0) ? 
                            results.manipulation_types.join(', ') : 'None detected'}
                        </span>
                      </div>
                    </div>
                    
                    {/* Type Confidences */}
                    <div
                      className={`mt-3 p-3 bg-white/5 rounded-lg border border-white/10 ${results && !isAnalyzing && aiAnalysis ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                      onClick={results && !isAnalyzing && aiAnalysis ? () => {
                        const text = results.type_confidences
                          ? Object.entries(results.type_confidences).map(([k, v]) => `${k}: ${v.toFixed(2)}`).join(', ')
                          : 'None available';
                        sendChatMessage(buildAspectMessage('Type Confidences', text));
                      } : undefined}
                    >
                      <div className="text-white font-semibold mb-2 text-sm">Type Confidences:</div>
                      <div className="grid grid-cols-2 gap-2">
                        {results.type_confidences ? 
                          Object.entries(results.type_confidences).map(([k, v]) => (
                            <div key={k} className="flex items-center text-sm p-2 bg-white/5 rounded border border-white/10">
                              <span className="text-gray-400">{k}:</span>
                              <span className="text-gray-300 font-semibold ml-2">{v.toFixed(2)}</span>
                            </div>
                          )) : 
                          <div className="text-gray-300 text-sm">None available</div>
                        }
                      </div>
                    </div>
                    
                    {/* Token Scores */}
                    <div
                      className={`mt-3 p-3 bg-white/5 rounded-lg border border-white/10 ${results && !isAnalyzing && aiAnalysis ? 'cursor-pointer hover:bg-white/10 transition-colors' : ''}`}
                      onClick={results && !isAnalyzing && aiAnalysis ? () => {
                        const text = (results.token_scores && Object.keys(results.token_scores).length > 0)
                          ? Object.entries(results.token_scores).map(([k, v]) => `${k}: ${v.toFixed(2)}`).join(', ')
                          : 'None available';
                        sendChatMessage(buildAspectMessage('Token Scores', text));
                      } : undefined}
                    >
                      <div className="flex items-center">
                        <span className="text-white font-semibold text-sm">Token Scores:</span>
                        <span className="text-gray-300 text-sm ml-2">
                          {results.token_scores && Object.keys(results.token_scores).length > 0 ? 
                            Object.entries(results.token_scores).map(([k, v]) => `${k}: ${v.toFixed(2)}`).join(', ') : 
                            'None available'
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="glass-card p-3 border border-white/10 rounded-xl shadow-lg h-[680px] overflow-y-auto flex flex-col">
              {/* Section Title */}
              <div className="text-center pb-3 border-b border-white/20 mb-3">
                <h2 className="text-sm font-bold text-white">How to Use HAMMER</h2>
                <p className="text-gray-400 text-xs mt-2">Follow these simple steps to experience HAMMER's capabilities</p>
              </div>
            
            {/* Step 1: Image Upload */}
            <div className="p-2 rounded-lg">
              <div className="flex items-center mb-1">
                <div className="w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mr-2">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
                <h3 className="text-xs font-semibold text-white flex items-center">
                  <Image className="mr-1" size={14} />
                  Image Upload
                </h3>
              </div>
              <div className="border-2 border-dashed border-gray-400 rounded-lg p-3 text-center hover:border-blue-400 transition-colors">
                <input
                  key={fileInputKey}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                  ref={fileInputRef}
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-300 mb-1 text-sm">
                    {selectedFile ? selectedFile.name : 'Click to upload image file'}
                  </p>
                  <p className="text-xs text-gray-500">
                    Supports JPG, PNG, GIF formats
                  </p>
                </label>
              </div>
            </div>

            {/* Divider */}
            <div className="border-t border-white/20 mx-2"></div>

            {/* Step 2: Text Input */}
            <div className="p-2 rounded-lg">
              <div className="flex items-center mb-1">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mr-2">
                  <span className="text-white text-xs font-bold">2</span>
                </div>
                <h3 className="text-xs font-semibold text-white flex items-center">
                  <FileText className="mr-1" size={14} />
                  Text Input
                </h3>
              </div>
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Please enter relevant text content..."
                className="w-full h-48 bg-white/10 border border-white/20 rounded-lg p-2 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400 resize-none text-sm"
              />
            </div>

            {/* Divider */}
            <div className="border-t border-white/20 mx-2"></div>

            {/* Step 3: Analyze Button */}
            <div className="p-2 rounded-lg">
              <div className="flex items-center mb-1">
                <div className="w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mr-2">
                  <span className="text-white text-xs font-bold">3</span>
                </div>
                <h3 className="text-xs font-semibold text-white flex items-center">
                  <Play className="mr-1" size={14} />
                  Start Analysis
                </h3>
              </div>
              <button
                onClick={handleAnalyze}
                disabled={!selectedFile || !textInput.trim() || isAnalyzing}
                className="w-full btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed py-2 rounded-lg border border-white/20 hover:border-blue-400 transition-colors text-sm"
              >
                <Play size={16} />
                <span>Start Analysis</span>
              </button>
            </div>

            {/* Divider */}
            <div className="border-t border-white/20 mx-2"></div>

            {/* Step 4: View Results */}
            <div className="p-1 rounded-lg">
              <div className="flex items-center mb-1">
                <div className="w-4 h-4 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mr-2">
                  <span className="text-white text-xs font-bold">4</span>
                </div>
                <h3 className="text-xs font-semibold text-white flex items-center">
                  <BarChart3 className="mr-1" size={12} />
                  View Results
                </h3>
              </div>
              {!isAnalyzing && !results && (
                <div className="text-center">
                  <BarChart3 className="w-5 h-5 text-gray-400 mx-auto mb-2" />
                  <h3 className="text-sm font-semibold text-gray-400 mb-2">Waiting for Analysis</h3>
                  <p className="text-gray-500 text-sm">
                    Please upload an image or enter text, then click "Start Analysis"
                  </p>
                </div>
              )}
              {isAnalyzing && (
                <div className="text-center">
                  <BarChart3 className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                  <h3 className="text-sm font-semibold text-blue-400 mb-2">Analyzing...</h3>
                  <p className="text-gray-300 text-sm">HAMMER model is processing your data</p>
                </div>
              )}
              {results && !results.error && (
                <div className="text-center">
                  <div className="w-4 h-4 text-green-400 mx-auto mb-1 flex items-center justify-center">
                    <span className="text-xs">✓</span>
                  </div>
                  <h3 className="text-xs font-semibold text-green-400 mb-1">Analysis Complete</h3>
                  <p className="text-gray-300 text-xs">Results displayed below</p>
                </div>
              )}
              {results && results.error && (
                <div className="text-center">
                  <AlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-2" />
                  <h3 className="text-base font-semibold text-red-400 mb-1">Analysis Failed</h3>
                  <p className="text-gray-300 text-sm">Please try again</p>
                </div>
              )}
            </div>
          </div>
          )}




        </div>

        {/* Right Side: HAMMER Result Guide */}
        <div className="flex flex-col h-full min-h-0">
          <div className="glass-card p-3 border border-white/10 rounded-xl shadow-lg h-[680px] overflow-hidden flex flex-col">
            <div className="relative text-center pb-3 border-b border-white/20 mb-3 flex-shrink-0">
              {/* Move Buttons: AI Analysis to left position (was Restart) */}
              <div className="absolute left-0 top-[1px]">
                <div
                  className="w-32 justify-center bg-gradient-to-r from-green-500/20 to-green-600/20 border border-green-500/30 text-green-400 text-sm font-semibold py-2.5 px-3 rounded-lg flex items-center space-x-2"
                >
                  <Brain size={16} />
                  <span>AI Analysis</span>
                </div>
              </div>

              {/* Move Buttons: Restart to right position (was Guidance) */}
              <div className="absolute right-0 top-[1px]">
                <button
                  onClick={() => {
                    // Interrupt AI analysis
                    if (aiAbortController) {
                      try { aiAbortController.abort(); } catch {}
                    }
                    setSelectedFile(null);
                    setTextInput('');
                    setResults(null);
                    setAiAnalysis(null);
                    aiAnalysisStartedRef.current = false;
                    setChatMessages([]);
                    setChatInput('');
                    setIsAnalyzing(false);
                    // Return to Demo page
                    setActiveTab && setActiveTab('demo');
                    // Clear and reset file input so the same file can be selected again
                    if (fileInputRef && fileInputRef.current) {
                      try { fileInputRef.current.value = ''; } catch {}
                    }
                    setFileInputKey((k) => k + 1);
                  }}
                  className="w-32 justify-center bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white text-sm font-semibold py-2.5 px-3 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl flex items-center space-x-2"
                >
                  <RefreshCw size={16} />
                  <span>Restart</span>
                </button>
              </div>

              <h4 className="text-sm font-bold text-white">HAMMER Result Guide</h4>
              <p className="text-gray-400 text-xs mt-2">Understanding the analysis results</p>
            </div>
            <div className="flex flex-col gap-3 text-xs h-[calc(100%-4rem)]">
              {/* AI Analysis Results - Replace original content */}
              {aiAnalysis ? (
                <div className="flex flex-col h-full">
                  <div ref={chatScrollRef} className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                    <div className="p-3 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-lg border border-green-500/20">
                      <div className="flex items-center mb-2">
                        <Brain className="w-4 h-4 text-green-400 mr-2" />
                        <strong className="text-green-300 text-sm">AI Analysis</strong>
                      </div>
                      <div className="text-gray-300 text-xs leading-relaxed whitespace-pre-line">
                        {renderHighlightedText(aiAnalysis)}
                      </div>
                    </div>
                    
                    {/* Chat History */}
                    {chatMessages.map((msg, idx) => (
                      <div key={idx} className={`p-3 rounded-lg text-xs ${msg.role === 'user' ? 'bg-blue-500/10 border border-blue-500/20 ml-8' : 'bg-white/5 border border-white/10 mr-8'}`}>
                        <div className="font-semibold mb-1 text-gray-400">{msg.role === 'user' ? 'You' : 'AI'}</div>
                        <div className="text-gray-300 whitespace-pre-line">{renderHighlightedText(msg.content)}</div>
                      </div>
                    ))}
                    {isChatting && (
                      <div className="p-3 rounded-lg text-xs bg-white/5 border border-white/10 mr-8">
                        <div className="flex items-center space-x-2 text-gray-400">
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Chat Input */}
                  <div className="pt-3 mt-auto flex-shrink-0">
                    <div className="flex items-center space-x-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask AI about the results..."
                        className="flex-1 bg-white/5 border border-white/20 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-green-500/50"
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!chatInput.trim() || isChatting}
                        className="bg-green-500/20 hover:bg-green-500/30 border border-green-500/30 text-green-400 p-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              ) : isAiAnalyzing ? (
                <div className="p-3 bg-gradient-to-r from-green-500/10 to-blue-500/10 rounded-lg border border-green-500/20">
                  <div className="flex items-center">
                    <Brain className="w-4 h-4 text-green-400 mr-2 animate-pulse" />
                    <span className="text-green-300 text-sm">AI Analyzing...</span>
                  </div>
                  <div className="mt-2 text-gray-400 text-xs">
                    Calling Gemini AI for deep analysis, please wait...
                  </div>
                </div>
              ) : (
                <div className="space-y-3 overflow-y-auto pr-2 scrollbar-thin h-full">
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300 text-xs">Prediction</strong>
                    <p className="text-gray-300 mt-1 text-xs">System's judgment: REAL or FAKE.</p>
                  </div>
                  
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300 text-xs">Manipulation Probability</strong>
                    <p className="text-gray-300 mt-1 text-xs">Value between 0 and 1. The higher, the more likely manipulated.</p>
                    <ul className="text-gray-400 mt-1 ml-3 text-xs">
                      <li>• &lt;0.3 → likely authentic</li>
                      <li>• &gt;0.7 → likely manipulated</li>
                      <li>• 0.4–0.6 → uncertain, needs fact-checking</li>
                    </ul>
                  </div>
                  
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300 text-xs">IOU Score</strong>
                    <p className="text-gray-300 mt-1 text-xs">Measures how well the detected suspicious area matches the reference.</p>
                    <ul className="text-gray-400 mt-1 ml-3 text-xs">
                      <li>• Higher = more reliable detection</li>
                      <li>• Around 0.5 = medium confidence</li>
                    </ul>
                  </div>
                  
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300 text-xs">Manipulation Types</strong>
                    <p className="text-gray-300 mt-1 text-xs">The suspected manipulation method:</p>
                    <ul className="text-gray-400 mt-1 ml-3 text-xs">
                      <li>• face_swap → swapped faces</li>
                      <li>• face_attribute → changed facial traits</li>
                      <li>• text_swap → replaced or rewritten text</li>
                      <li>• text_attribute → altered text</li>
                    </ul>
                  </div>
                  
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300 text-xs">Type Confidences</strong>
                    <p className="text-gray-300 mt-1 text-xs">Likelihood for each manipulation type.</p>
                    <p className="text-gray-400 mt-1 text-xs">Higher = more suspicious</p>
                  </div>
                  
                  <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                    <strong className="text-blue-300 text-xs">Token Scores</strong>
                    <p className="text-gray-300 mt-1 text-xs">How strongly your input text matches the analyzed content.</p>
                    <p className="text-gray-400 mt-1 text-xs">Higher = more relevant</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );



  const renderModelContentOld = () => {
    const enhancements = [
      {
        icon: Image,
        title: 'Denoising and Deblurring',
        description: 'Image restoration with Real-ESRGAN and Restormer.',
        figure: 'Figure 1 – Methodology pipeline (PDF p.12)',
        color: 'from-blue-500 to-cyan-500',
        imageComponent: (
          <div className="mt-3 p-3 bg-white/5 rounded-lg border border-white/10">
            <div className="text-center mb-2">
              <h4 className="text-xs font-semibold text-white mb-1">Figure 1: Basketball Players with Heatmaps</h4>
              <p className="text-xs text-gray-400 mb-2">Emotional intensity analysis using heatmaps on facial expressions</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={figure0} 
                alt="Basketball players with heatmaps" 
                className="max-w-full h-auto rounded-lg shadow-lg"
                style={{ maxHeight: '200px' }}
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
          <div className="mt-3 p-3 bg-white/5 rounded-lg border border-white/10">
            <div className="text-center mb-2">
              <h4 className="text-xs font-semibold text-white mb-1">Figure 2: Emotion Flipping Study</h4>
              <p className="text-xs text-gray-400 mb-2">Three-panel comparison showing original vs manipulated scenarios</p>
            </div>
            <div className="flex justify-center">
              <img 
                src={figure1} 
                alt="Emotion flipping study" 
                className="max-w-full h-auto rounded-lg shadow-lg"
                style={{ maxHeight: '200px' }}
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
          <div className="mt-3 space-y-2">
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="text-center mb-1">
                <h4 className="text-xs font-semibold text-white">Figure 3: Veteran Portrait</h4>
                <p className="text-xs text-gray-400">Original image for comparison</p>
              </div>
              <div className="flex justify-center">
                <img 
                  src={figure2} 
                  alt="Veteran portrait" 
                  className="max-w-full h-auto rounded-lg shadow-lg"
                  style={{ maxHeight: '150px' }}
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-2">
              <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                <div className="text-center mb-1">
                  <h5 className="text-xs font-semibold text-white">Figure 4: Manipulated</h5>
                  <p className="text-xs text-gray-400">X Factor - Smiling Face</p>
                </div>
                <div className="flex justify-center">
                  <img 
                    src={figure3} 
                    alt="X Factor manipulated" 
                    className="max-w-full h-auto rounded-lg shadow-lg"
                    style={{ maxHeight: '100px' }}
                  />
                </div>
              </div>
              
              <div className="p-2 bg-white/5 rounded-lg border border-white/10">
                <div className="text-center mb-1">
                  <h5 className="text-xs font-semibold text-white">Figure 5: Original</h5>
                  <p className="text-xs text-gray-400">X Factor - Sad Expression</p>
                </div>
                <div className="flex justify-center">
                  <img 
                    src={figure4} 
                    alt="X Factor original" 
                    className="max-w-full h-auto rounded-lg shadow-lg"
                    style={{ maxHeight: '100px' }}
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
          <div className="mt-3 space-y-2">
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="text-center mb-1">
                <h4 className="text-xs font-semibold text-white">Figure 6: Trump-Volcano Analysis</h4>
                <p className="text-xs text-gray-400">HAMMER model assessment of manipulated image</p>
              </div>
              <div className="flex justify-center">
                <img 
                  src={figure5} 
                  alt="Trump volcano analysis" 
                  className="max-w-full h-auto rounded-lg shadow-lg"
                  style={{ maxHeight: '150px' }}
                />
              </div>
            </div>
            
            <div className="p-3 bg-white/5 rounded-lg border border-white/10">
              <div className="text-center mb-1">
                <h4 className="text-xs font-semibold text-white">Figure 7: SAM Model Separation</h4>
                <p className="text-xs text-gray-400">Foreground-background segmentation visualization</p>
              </div>
              <div className="flex justify-center">
                <img 
                  src={figure6} 
                  alt="SAM model separation" 
                  className="max-w-full h-auto rounded-lg shadow-lg"
                  style={{ maxHeight: '120px' }}
                />
              </div>
            </div>
          </div>
        )
      }
    ];

    const limitations = [
      {
        icon: XCircle,
        title: 'Self-consistent fakes can bypass',
        description: 'Sophisticated manipulations that maintain internal consistency'
      },
      {
        icon: AlertTriangle,
        title: 'No fact-checking ability',
        description: 'Cannot verify factual accuracy of content'
      },
      {
        icon: Clock,
        title: 'High computational cost',
        description: 'Not suitable for real-time social media scanning'
      }
    ];

    const futureDirections = [
      {
        icon: Network,
        title: 'Knowledge Integration',
        description: 'Integrate knowledge graphs and web verification'
      },
      {
        icon: Zap,
        title: 'Real-time Optimization',
        description: 'Optimize for real-time social media scanning'
      },
      {
        icon: Monitor,
        title: 'Multimodal Extension',
        description: 'Extend to video + audio disinformation'
      },
      {
        icon: BarChart3,
        title: 'Visualization Tools',
        description: 'Create user-friendly visualization tools'
      }
    ];

    return (
      <div className="space-y-4">
        {/* Header Section */}
        <div className="text-center mb-4">
          <h1 className="text-3xl font-bold text-white mb-2">The HAMMER Model</h1>
          <p className="text-gray-300 text-sm">
            A comprehensive approach to detecting multimodal disinformation through advanced AI techniques and innovative enhancements
          </p>
        </div>

        {/* Background Section */}
        <section className="glass-card p-4">
          <div className="flex items-center mb-3">
            <h2 className="text-xl font-bold text-white">Background</h2>
          </div>
          <div className="space-y-2 text-gray-300 text-sm leading-relaxed">
            <p>
              Disinformation spreads faster than real news on social media, influencing elections, 
              public health, and global issues.
            </p>
            <p>
              This research applies the HAMMER model to detect multimodal disinformation (images + text).
            </p>
          </div>
        </section>

        {/* Dataset Section */}
        <section className="glass-card p-4">
          <div className="flex items-center mb-3">
            <h2 className="text-xl font-bold text-white">Dataset: DGM4</h2>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            The DGM4 dataset simulates manipulated news pairs:
          </p>
          
          <div className="grid md:grid-cols-2 gap-3 mb-3">
            <div className="space-y-2">
              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <h3 className="text-sm font-semibold text-white mb-1">FS (Face Swap)</h3>
                <p className="text-gray-300 text-xs">Replace one person's face with another.</p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <h3 className="text-sm font-semibold text-white mb-1">FA (Face Attribute)</h3>
                <p className="text-gray-300 text-xs">Change facial expressions (e.g., smile → frown).</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <h3 className="text-sm font-semibold text-white mb-1">TS (Text Swap)</h3>
                <p className="text-gray-300 text-xs">Replace the caption with a different sentence.</p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg border border-white/10">
                <h3 className="text-sm font-semibold text-white mb-1">TA (Text Attribute)</h3>
                <p className="text-gray-300 text-xs">Flip sentiment in text (neutral/positive → negative).</p>
              </div>
            </div>
          </div>
          
          <div className="p-3 bg-blue-500/20 rounded-lg border border-blue-400/30">
            <p className="text-blue-300 font-semibold text-sm">
              Contains 230k samples, with over 150k manipulated pairs.
            </p>
          </div>
        </section>

        {/* Model Section */}
        <section className="glass-card p-4">
          <div className="flex items-center mb-3">
            <h2 className="text-xl font-bold text-white">Model: HAMMER</h2>
          </div>
          <p className="text-gray-300 text-sm mb-3">
            HAMMER (HierArchical Multi-modal Manipulation Reasoning TRansformer) combines:
          </p>
          
          <div className="grid md:grid-cols-3 gap-3 mb-3">
            <div className="p-3 bg-white/10 rounded-lg border border-white/10 text-center">
              <Target className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-white mb-1">Binary Classification</h3>
              <p className="text-gray-300 text-xs">Real vs manipulated</p>
            </div>
            <div className="p-3 bg-white/10 rounded-lg border border-white/10 text-center">
              <BarChart3 className="w-8 h-8 text-green-400 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-white mb-1">Multi-label Classification</h3>
              <p className="text-gray-300 text-xs">FS, FA, TS, TA</p>
            </div>
            <div className="p-3 bg-white/10 rounded-lg border border-white/10 text-center">
              <Eye className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <h3 className="text-sm font-semibold text-white mb-1">Grounding</h3>
              <p className="text-gray-300 text-xs">Localizes manipulated regions</p>
            </div>
          </div>
          
          <div className="p-3 bg-green-500/20 rounded-lg border border-green-400/30">
            <p className="text-green-300 font-semibold text-sm">
              Strength: Explains where and how manipulation occurs.
            </p>
          </div>
        </section>


        {/* Findings Section */}
        <section className="glass-card p-6">
          <div className="flex items-center mb-5">
            <h2 className="text-3xl font-bold text-white">Findings</h2>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-green-500/20 rounded-xl border border-green-400/30">
              <h3 className="text-xl font-semibold text-green-200 mb-2">Key Finding 1</h3>
              <p className="text-green-100 font-medium text-2xl leading-relaxed">
                Multimodal detection works better than single-modality approaches, achieving superior accuracy through joint analysis of visual and textual information.
              </p>
            </div>
            
            <div className="p-4 bg-blue-500/20 rounded-xl border border-blue-400/30">
              <h3 className="text-xl font-semibold text-blue-200 mb-2">Key Finding 2</h3>
              <p className="text-blue-100 font-medium text-2xl leading-relaxed">
                Enhancements significantly improved recognition performance, especially for FA+TA manipulation combinations, demonstrating the effectiveness of our method improvements.
              </p>
            </div>
            
            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-white mb-2">Current Limitations</h3>
              <div className="grid md:grid-cols-3 gap-3">
                {limitations.map((limitation, index) => (
                  <div key={index} className="p-4 bg-white/10 rounded-xl border border-white/10 h-full">
                    <div className="flex items-center mb-2.5">
                      <limitation.icon className="w-6 h-6 text-red-400 mr-2" />
                      <h4 className="text-lg font-semibold text-white">{limitation.title}</h4>
                    </div>
                    <p className="text-gray-200 text-base leading-relaxed">{limitation.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Future Directions */}
        <section className="glass-card p-6">
          <div className="flex items-center mb-6">
            <ArrowRight className="w-9 h-9 text-purple-400 mr-3" />
            <h2 className="text-4xl font-bold text-white">Future Directions</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {futureDirections.map((direction, index) => (
              <div key={index} className="p-4 bg-white/10 rounded-xl border border-white/10 h-full">
                <div className="flex items-center mb-2.5">
                  <direction.icon className="w-7 h-7 text-purple-400 mr-2" />
                  <h3 className="text-xl font-semibold text-white">{direction.title}</h3>
                </div>
                <p className="text-gray-200 text-lg leading-relaxed">{direction.description}</p>
              </div>
            ))}
          </div>
        </section>

      </div>
    );
  };


  const renderArchitectureContentOld = () => (
    <div className="space-y-6">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-white mb-3">Technical Architecture</h1>
        <p className="text-gray-300 text-sm">
          Deep dive into the technical implementation and workflow of HAMMER multimodal disinformation detection system
        </p>
      </div>

      {/* System Architecture Flow */}
      <section className="glass-card p-6">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">System Architecture Flow</h2>
        <div className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-lg">
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-white/10 border border-white/10">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-bold">1</span>
                  </div>
                  <div>
                    <strong className="text-blue-300 text-2xl">Environment Setup</strong>
                    <p className="text-gray-300 mt-2 text-xl leading-relaxed">Install separate Conda environments for conflicting dependencies</p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-white/10 border border-white/10">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-bold">2</span>
                  </div>
                  <div>
                    <strong className="text-green-300 text-2xl">Image Processing Pipeline</strong>
                    <p className="text-gray-300 mt-2 text-xl leading-relaxed">HyperStyle → StyleCLIP → Emotion Editing & Face Alignment</p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-white/10 border border-white/10">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-bold">3</span>
                  </div>
                  <div>
                    <strong className="text-purple-300 text-2xl">Restoration (Optional)</strong>
                    <p className="text-gray-300 mt-2 text-xl leading-relaxed">Use Restormer and Real-ESRGAN for distorted image preprocessing</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-3">
              <div className="p-4 rounded-lg bg-white/10 border border-white/10">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-bold">4</span>
                  </div>
                  <div>
                    <strong className="text-orange-300 text-2xl">FG-BG Separation</strong>
                    <p className="text-gray-300 mt-2 text-xl leading-relaxed">SAM + Coco Torchvision + CLIP for consistency checking</p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-white/10 border border-white/10">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-bold">5</span>
                  </div>
                  <div>
                    <strong className="text-red-300 text-2xl">HAMMER Analysis</strong>
                    <p className="text-gray-300 mt-2 text-xl leading-relaxed">Input processed image-text pairs for manipulation detection</p>
                  </div>
                </div>
              </div>
              
              <div className="p-4 rounded-lg bg-white/10 border border-white/10">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-white text-sm font-bold">6</span>
                  </div>
                  <div>
                    <strong className="text-cyan-300 text-2xl">Performance Comparison</strong>
                    <p className="text-gray-300 mt-2 text-xl leading-relaxed">Compare original vs processed pairs for detection accuracy</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Components */}
      <section className="glass-card p-6">
        <h2 className="text-lg font-bold text-white mb-4 text-center">Core Components</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: 'HAMMER Core', tech: 'PyTorch + Transformers', color: 'from-blue-500 to-purple-600' },
            { name: 'StyleCLIP', tech: 'CLIP + StyleGAN2', color: 'from-green-500 to-teal-600' },
            { name: 'HyperStyle', tech: 'StyleGAN + Optimization', color: 'from-purple-500 to-pink-600' },
            { name: 'Restormer', tech: 'Experimental restoration', color: 'from-orange-500 to-red-600' },
            { name: 'Real-ESRGAN', tech: 'Experimental restoration', color: 'from-orange-500 to-pink-600' },
            { name: 'SAM', tech: 'Segment Anything', color: 'from-cyan-500 to-blue-600' },
            { name: 'Coco Torchvision', tech: 'Prompt SAM Model', color: 'from-teal-600 to-cyan-500' },
            { name: 'Openai CLIP', tech: 'Compare the Foreground and Background', color: 'from-slate-900 to-blue-600' }
          ].map((component, index) => (
            <div
              key={component.name}
              className="p-4 rounded-lg bg-white/10 border border-white/10"
            >
              <div className={`w-full h-1 bg-gradient-to-r ${component.color} rounded-t-lg mb-3`}></div>
              <h3 className="text-sm font-semibold text-white mb-2">{component.name}</h3>
              <div className="tech-badge text-sm">{component.tech}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Model Features & Technical Advantages */}
      <section>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-3">Model Features</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                Multimodal Fusion: Combines visual and textual information
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                Attention Mechanism: Captures cross-modal correlations
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                End-to-End Training: Optimizes overall performance
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                Interpretability: Provides detailed analysis results
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-3">Technical Advantages</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                High Detection Accuracy: Achieves 94.2% accuracy
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                Real-time Processing: Response time less than 2 seconds
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                Strong Robustness: Adapts to various attack methods
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                Good Scalability: Supports new detection tasks
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );


  const renderResultsContentOld = () => (
    <div className="space-y-3">
      <div className="text-center mb-3">
        <h1 className="text-2xl font-bold text-white mb-2">Experimental Results</h1>
        <p className="text-gray-300 text-xs">
          Detailed performance evaluation results of HAMMER model on multiple datasets and tasks
        </p>
      </div>

      {/* Performance Metrics */}
      <section className="glass-card p-3">
        <h2 className="text-sm font-bold text-white mb-2 text-center">Core Performance Metrics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { title: 'Accuracy', value: '94.2%', color: 'from-green-500 to-emerald-600' },
            { title: 'Precision', value: '91.8%', color: 'from-blue-500 to-cyan-600' },
            { title: 'Recall', value: '93.6%', color: 'from-purple-500 to-pink-600' },
            { title: 'F1 Score', value: '92.7%', color: 'from-orange-500 to-red-600' }
          ].map((metric) => (
            <div key={metric.title} className="p-2 rounded-lg bg-white/10">
              <div className={`text-sm font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent mb-1`}>
                {metric.value}
              </div>
              <div className="text-white font-medium text-xs">{metric.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="glass-card p-3">
        <h2 className="text-sm font-bold text-white mb-2 text-center">Method Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-600">
                <th className="text-white font-semibold py-2 px-2">Method</th>
                <th className="text-white font-semibold py-2 px-2">Accuracy</th>
                <th className="text-white font-semibold py-2 px-2">Precision</th>
                <th className="text-white font-semibold py-2 px-2">Recall</th>
                <th className="text-white font-semibold py-2 px-2">F1 Score</th>
              </tr>
            </thead>
            <tbody>
              {[
                { method: 'HAMMER (Ours)', accuracy: 94.2, precision: 91.8, recall: 93.6, f1: 92.7 },
                { method: 'FakeLocator', accuracy: 89.5, precision: 87.2, recall: 88.9, f1: 88.0 },
                { method: 'CLIP-based', accuracy: 86.3, precision: 84.1, recall: 85.7, f1: 84.9 },
                { method: 'ResNet-BERT', accuracy: 82.7, precision: 80.5, recall: 81.8, f1: 81.1 },
                { method: 'Traditional ML', accuracy: 76.4, precision: 74.2, recall: 75.8, f1: 75.0 }
              ].map((row, index) => (
                <tr key={row.method} className={`border-b border-gray-700 ${index === 0 ? 'bg-blue-500/10' : ''}`}>
                  <td className="py-2 px-2">
                    <span className={`${index === 0 ? 'text-blue-300 font-semibold' : 'text-gray-300'} text-xs`}>
                      {row.method}
                    </span>
                  </td>
                  <td className="py-2 px-2 text-gray-300 text-xs">{row.accuracy}%</td>
                  <td className="py-2 px-2 text-gray-300 text-xs">{row.precision}%</td>
                  <td className="py-2 px-2 text-gray-300 text-xs">{row.recall}%</td>
                  <td className="py-2 px-2 text-gray-300 text-xs">{row.f1}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Experiment Results */}
      <section className="glass-card p-3">
        <h2 className="text-sm font-bold text-white mb-2 text-center">Specialized Experimental Results</h2>
        <div className="grid md:grid-cols-3 gap-3">
          {[
            {
              title: 'Emotional Manipulation Detection',
              description: 'Detection performance after StyleCLIP emotional expression editing',
              accuracy: '96.1%',
              samples: 1250,
              icon: Eye
            },
            {
              title: 'Post-Restoration Detection',
              description: 'Detection performance after Restormer and Real-ESRGAN restoration',
              accuracy: '92.8%',
              samples: 980,
              icon: Zap
            },
            {
              title: 'Foreground-Background Consistency',
              description: 'Foreground-background consistency check based on SAM segmentation',
              accuracy: '89.4%',
              samples: 750,
              icon: Target
            }
          ].map((experiment) => {
            const Icon = experiment.icon;
            return (
              <div key={experiment.title} className="p-2 rounded-lg bg-white/10 border border-white/10">
                <Icon className="w-4 h-4 text-blue-400 mb-2" />
                <h3 className="text-xs font-semibold text-white mb-1">{experiment.title}</h3>
                <p className="text-gray-300 text-xs mb-2">{experiment.description}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-green-400">{experiment.accuracy}</span>
                  <span className="text-gray-400 text-xs">{experiment.samples} samples</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dataset Statistics */}
      <section className="glass-card p-3">
        <h2 className="text-sm font-bold text-white mb-2 text-center">Dataset Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {[
            { label: 'Training Samples', value: '45,000', icon: BarChart3 },
            { label: 'Test Samples', value: '12,000', icon: TrendingUp },
            { label: 'Validation Samples', value: '8,000', icon: Award },
            { label: 'Data Sources', value: '6', icon: Eye }
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="text-center p-2 rounded-lg bg-white/10 border border-white/10">
              <Icon className="w-4 h-4 text-blue-400 mx-auto mb-1" />
              <div className="text-sm font-bold text-white mb-1">{value}</div>
              <div className="text-gray-300 text-xs">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Key Findings & Technical Contributions */}
      <section>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-3">Key Findings</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                Multimodal fusion significantly improves detection performance
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                Emotional manipulation detection achieves highest accuracy of 96.1%
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                Image restoration preprocessing effectively enhances robustness
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full mt-1.5 mr-3"></span>
                Foreground-background consistency check provides additional verification
              </li>
            </ul>
          </div>

          <div className="p-6 rounded-lg bg-white/10 border border-white/10">
            <h3 className="text-sm font-semibold text-white mb-3">Technical Contributions</h3>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                Innovative multimodal attention mechanism design
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                Integrated pipeline with multiple image processing technologies
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                End-to-end interpretable detection framework
              </li>
              <li className="flex items-start">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mt-1.5 mr-3"></span>
                Practical disinformation detection toolchain
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      // Main menu cases
      case 'main-content':
        return renderHomeContent();
      case 'hammer-home':
        return <HammerHome />;
      case 'main-hammer-extended':
        return (
          <div className="max-w-6xl mx-auto p-6">
            <div className="text-center">
              <Brain className="w-16 h-16 text-purple-400 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-4">HAMMER Extended</h1>
              <p className="text-gray-300 text-lg">Deep dive into HAMMER's algorithms, implementation, and research insights</p>
            </div>
          </div>
        );
      case 'main-dgm4-dataset':
        return (
          <div className="max-w-6xl mx-auto p-6">
            <div className="text-center">
              <Database className="w-16 h-16 text-orange-400 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-4">DGM4 Dataset</h1>
              <p className="text-gray-300 text-lg">Comprehensive multimodal manipulation detection dataset with detailed analysis</p>
            </div>
          </div>
        );
      // Content pages
      case 'home':
        return renderHomeContent();
      case 'demo':
        return renderDemoContent();
      case 'method-improvements':
        return <MethodImprovements />;
      case 'method-improvements-1':
        return <MethodImprovements1 />;
      case 'method-improvements-2':
        return <MethodImprovements2 />;
      case 'reverse-image-search':
        return <ReverseImageSearch />;
      case 'foreground-background-consistency':
        return <ForegroundBackgroundConsistency />;
      // Model sub-pages
      case 'model-overview':
        return <ModelOverview />;
      case 'model-technical':
        return <ModelTechnical />;
      case 'model-findings':
        return <ModelFindings />;
      // Architecture sub-pages
      case 'architecture-flow':
        return <ArchitectureFlow />;
      case 'architecture-components':
        return <ArchitectureComponents />;
      case 'architecture-implementation':
        return <ArchitectureImplementation />;
      // Results sub-pages
      case 'results-performance':
        return <ResultsPerformance />;
      case 'results-experiments':
        return <ResultsExperiments />;
      case 'results-analysis':
        return <ResultsAnalysis />;
      // HAMMER Extended main page and sub-pages
      case 'main-hammer-extended':
        return <HammerAlgorithm />;
      case 'hammer-algorithm':
        return <HammerAlgorithm />;
      case 'hammer-architecture':
        return <HammerArchitecture />;
      case 'hammer-training':
        return <HammerTraining />;
      case 'hammer-mathematics':
        return <HammerMathematics />;
      case 'hammer-performance':
        return <HammerPerformance />;
      case 'hammer-implementation':
        return <HammerImplementation />;
      case 'hammer-research':
        return <HammerResearch />;
      // DGM4 Dataset main page and sub-pages
      case 'main-dgm4-dataset':
        return <DGM4Overview />;
      case 'dgm4-home':
        return <DGM4Overview />;
      case 'dgm4-overview':
        return <DGM4Overview />;
      case 'dgm4-samples':
        return <DGM4Samples />;
      case 'dgm4-statistics':
        return <DGM4Statistics />;
      case 'dgm4-usage':
        return <DGM4Usage />;
      case 'dgm4-manipulation-types':
        return <DGM4ManipulationTypes />;
      case 'dgm4-manipulation-types-1':
        return <DGM4ManipulationTypes1 />;
      case 'dgm4-manipulation-types-2':
        return <DGM4ManipulationTypes2 />;
      case 'dgm4-quality-metrics':
        return <DGM4QualityMetrics />;
      case 'dgm4-demographics':
        return <DGM4Demographics />;
      case 'dgm4plus-global-scene':
        return <DGM4PlusGlobalScene onNavigate={setActiveTab} />;
      case 'dgm4plus-manipulation-types':
        return <DGM4PlusManipulationTypes onNavigate={setActiveTab} />;
      case 'dgm4plus-quality':
        return <DGM4PlusQuality onNavigate={setActiveTab} />;
      case 'sgs-overview':
        return <SGSOverview onNavigate={setActiveTab} />;
      case 'sgs-method':
        return <SGSMethod onNavigate={setActiveTab} />;
      case 'sgs-integration':
        return <SGSIntegration onNavigate={setActiveTab} />;
      case 'sgs-results':
        return <SGSResults onNavigate={setActiveTab} />;
      default:
        return renderHomeContent();
    }
  };

  return (
    <>
      <div className="w-full h-full">
        {renderContent()}
      </div>
      {/* Global Video Modals (always available) */}
      {showGuidance && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-gray-900 rounded-lg border border-white/10 w-full max-w-3xl shadow-2xl">
            <div className="flex items-center justify-between p-2 border-b border-white/10">
              <h5 className="text-sm font-semibold text-white">Guidance Video</h5>
              <button
                onClick={() => { try { if (videoRef && videoRef.current) { videoRef.current.pause(); videoRef.current.currentTime = 0; } } catch {}; setShowGuidance(false); }}
                className="text-gray-300 hover:text-white transition-colors text-sm px-2 py-1 rounded hover:bg-white/10"
              >
                Close
              </button>
            </div>
            <div className="p-2">
              <video
                controls
                playsInline
                className="w-full rounded border border-white/10"
                ref={videoRef}
                src="/guidance.mp4"
              />
            </div>
          </div>
        </div>
      )}

      {showIntroduction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-gray-900 rounded-lg border border-white/10 w-full max-w-3xl shadow-2xl">
            <div className="flex items-center justify-between p-2 border-b border-white/10">
              <h5 className="text-sm font-semibold text-white">Introduction Video</h5>
              <button
                onClick={() => { try { if (introductionVideoRef && introductionVideoRef.current) { introductionVideoRef.current.pause(); introductionVideoRef.current.currentTime = 0; } } catch {}; setShowIntroduction(false); }}
                className="text-gray-300 hover:text-white transition-colors text-sm px-2 py-1 rounded hover:bg-white/10"
              >
                Close
              </button>
            </div>
            <div className="p-2">
              <video
                controls
                playsInline
                className="w-full rounded border border-white/10"
                ref={introductionVideoRef}
                src="/introduction.mp4"
              />
            </div>
          </div>
        </div>
      )}

      {showArchitecture && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="bg-gray-900 rounded-lg border border-white/10 w-full max-w-3xl shadow-2xl">
            <div className="flex items-center justify-between p-2 border-b border-white/10">
              <h5 className="text-sm font-semibold text-white">Architecture Video</h5>
              <button
                onClick={() => { try { if (architectureVideoRef && architectureVideoRef.current) { architectureVideoRef.current.pause(); architectureVideoRef.current.currentTime = 0; } } catch {}; setShowArchitecture(false); }}
                className="text-gray-300 hover:text-white transition-colors text-sm px-2 py-1 rounded hover:bg-white/10"
              >
                Close
              </button>
            </div>
            <div className="p-2">
              <video
                controls
                playsInline
                className="w-full rounded border border-white/10"
                ref={architectureVideoRef}
                src="/architecture.mp4"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;