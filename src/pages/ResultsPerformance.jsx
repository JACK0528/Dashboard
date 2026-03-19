import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  Award, 
  Target, 
  Eye, 
  Zap,
  ArrowLeft,
  ArrowRight
} from 'lucide-react';

const ResultsPerformance = () => {
  const performanceMetrics = {
    accuracy: {
      title: 'Accuracy',
      value: '94.2%',
      description: 'Overall accuracy on the test dataset',
      chart: [92.1, 93.5, 94.2, 93.8, 94.5],
      color: 'from-green-500 to-emerald-600'
    },
    precision: {
      title: 'Precision',
      value: '91.8%',
      description: 'Proportion of truly fake among detected disinformation',
      chart: [89.2, 90.5, 91.8, 91.2, 92.1],
      color: 'from-blue-500 to-cyan-600'
    },
    recall: {
      title: 'Recall',
      value: '93.6%',
      description: 'Proportion of all fake information correctly identified',
      chart: [91.5, 92.8, 93.6, 93.1, 94.0],
      color: 'from-purple-500 to-pink-600'
    },
    f1score: {
      title: 'F1 Score',
      value: '92.7%',
      description: 'Harmonic mean of precision and recall',
      chart: [90.3, 91.6, 92.7, 92.1, 93.0],
      color: 'from-orange-500 to-red-600'
    }
  };

  const comparisonData = [
    { method: 'HAMMER (Ours)', accuracy: 94.2, precision: 91.8, recall: 93.6, f1: 92.7 },
    { method: 'FakeLocator', accuracy: 89.5, precision: 87.2, recall: 88.9, f1: 88.0 },
    { method: 'CLIP-based', accuracy: 86.3, precision: 84.1, recall: 85.7, f1: 84.9 },
    { method: 'ResNet-BERT', accuracy: 82.7, precision: 80.5, recall: 81.8, f1: 81.1 },
    { method: 'Traditional ML', accuracy: 76.4, precision: 74.2, recall: 75.8, f1: 75.0 }
  ];

  const datasetStats = [
    { label: 'Training Samples', value: '45,000', icon: BarChart3 },
    { label: 'Test Samples', value: '12,000', icon: TrendingUp },
    { label: 'Validation Samples', value: '8,000', icon: Award },
    { label: 'Data Sources', value: '6', icon: Eye }
  ];

  return (
    <div className="space-y-4 p-2">
      <div className="space-y-4 p-2">
      {/* Header Section */}
      <div className="text-center mb-3.5">
        <h1 className="text-2xl font-bold text-white mb-1.5">Experimental Results</h1>
        <p className="text-gray-300 text-sm">
          Detailed performance evaluation results of HAMMER model on multiple datasets and tasks
        </p>
      </div>


      {/* Performance Metrics */}
      <section className="glass-card p-3.5">
        <h2 className="text-lg font-bold text-white mb-3.5 text-center">Core Performance Metrics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {Object.entries(performanceMetrics).map(([key, metric]) => (
            <div key={key} className="p-2.5 rounded-lg bg-white/10">
              <div className={`text-lg font-bold bg-gradient-to-r ${metric.color} bg-clip-text text-transparent mb-0.5`}>
                {metric.value}
              </div>
              <div className="text-white font-medium text-xs">{metric.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="glass-card p-3.5">
        <h2 className="text-lg font-bold text-white mb-3.5 text-center">Method Comparison</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-gray-600">
                <th className="text-white font-semibold py-1.5 px-2">Method</th>
                <th className="text-white font-semibold py-1.5 px-2">Accuracy</th>
                <th className="text-white font-semibold py-1.5 px-2">Precision</th>
                <th className="text-white font-semibold py-1.5 px-2">Recall</th>
                <th className="text-white font-semibold py-1.5 px-2">F1 Score</th>
              </tr>
            </thead>
            <tbody>
              {comparisonData.map((row, index) => (
                <tr key={row.method} className={`border-b border-gray-700 ${index === 0 ? 'bg-blue-500/10' : ''}`}>
                  <td className="py-1.5 px-2">
                    <span className={`${index === 0 ? 'text-blue-300 font-semibold' : 'text-gray-300'}`}>
                      {row.method}
                    </span>
                  </td>
                  <td className="py-1.5 px-2 text-gray-300">{row.accuracy}%</td>
                  <td className="py-1.5 px-2 text-gray-300">{row.precision}%</td>
                  <td className="py-1.5 px-2 text-gray-300">{row.recall}%</td>
                  <td className="py-1.5 px-2 text-gray-300">{row.f1}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Dataset Statistics */}
      <section className="glass-card p-3.5">
        <h2 className="text-lg font-bold text-white mb-3.5 text-center">Dataset Statistics</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {datasetStats.map(({ label, value, icon: Icon }) => (
            <div key={label} className="text-center p-2.5 rounded-lg bg-white/10 border border-white/10">
              <Icon className="w-5 h-5 text-blue-400 mx-auto mb-0.5" />
              <div className="text-base font-bold text-white mb-0.5">{value}</div>
              <div className="text-gray-300 text-xs">{label}</div>
            </div>
          ))}
        </div>
      </section>

      </div>
    </div>
  );
};

export default ResultsPerformance;
