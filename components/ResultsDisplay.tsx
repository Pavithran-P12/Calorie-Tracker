
import React from 'react';
import { CalculationResults, Goal } from '../types';

interface ResultsDisplayProps {
  results: CalculationResults | null;
  onGeneratePlan: () => void;
  isLoading: boolean;
  goal: Goal;
}

const getBMICategory = (bmi: number): { category: string, color: string } => {
    if (bmi < 18.5) return { category: 'Underweight', color: 'text-blue-400' };
    if (bmi < 24.9) return { category: 'Normal weight', color: 'text-green-400' };
    if (bmi < 29.9) return { category: 'Overweight', color: 'text-yellow-400' };
    return { category: 'Obesity', color: 'text-red-400' };
};

const getCalorieGoal = (tdee: number, goal: Goal): string => {
    switch(goal) {
        case 'lose':
            return `${tdee - 500} - ${tdee - 300}`;
        case 'gain':
            return `${tdee + 300} - ${tdee + 500}`;
        case 'maintain':
        default:
            return `${tdee}`;
    }
};

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, onGeneratePlan, isLoading, goal }) => {
  if (!results) {
    return (
      <div className="w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-8 flex items-center justify-center text-center">
        <div className="max-w-sm">
          <h2 className="text-xl font-semibold text-white">Your results will appear here</h2>
          <p className="text-slate-400 mt-2">Fill out the form and click "Calculate" to see your personalized metrics.</p>
        </div>
      </div>
    );
  }

  const bmiInfo = getBMICategory(results.bmi);
  const calorieGoal = getCalorieGoal(results.tdee, goal);

  return (
    <div className="w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 space-y-6">
      <h2 className="text-2xl font-bold text-white">Your Results</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
        <div className="bg-slate-900/70 p-4 rounded-lg">
          <p className="text-sm text-slate-400">BMI</p>
          <p className="text-3xl font-bold text-white">{results.bmi}</p>
          <p className={`text-sm font-semibold ${bmiInfo.color}`}>{bmiInfo.category}</p>
        </div>
        <div className="bg-slate-900/70 p-4 rounded-lg">
          <p className="text-sm text-slate-400">Daily Maintenance</p>
          <p className="text-3xl font-bold text-white">{results.tdee}</p>
          <p className="text-sm text-slate-400">calories/day</p>
        </div>
        <div className="bg-slate-900/70 p-4 rounded-lg">
          <p className="text-sm text-slate-400">Target Calories for Goal</p>
          <p className="text-3xl font-bold text-cyan-400">{calorieGoal}</p>
          <p className="text-sm text-slate-400">calories/day</p>
        </div>
      </div>
      <div className="pt-4">
        <button 
          onClick={onGeneratePlan} 
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold py-3 rounded-lg hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-indigo-500 transition-all duration-200 shadow-lg hover:shadow-indigo-500/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? 'Generating...' : 'Generate Plan with Gemini'}
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M5 2a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1V3a1 1 0 00-1-1H5zM5 8a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1V9a1 1 0 00-1-1H5zM5 14a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1v-1a1 1 0 00-1-1H5zM15 2a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1V3a1 1 0 00-1-1h-1zM15 8a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1V9a1 1 0 00-1-1h-1zM15 14a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1v-1a1 1 0 00-1-1h-1z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
