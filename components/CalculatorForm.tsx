
import React from 'react';
import { UserData, Gender, ActivityLevel, Goal } from '../types';
import { ACTIVITY_LEVELS, GOALS } from '../constants';

interface CalculatorFormProps {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  onSubmit: () => void;
}

const CalculatorForm: React.FC<CalculatorFormProps> = ({ userData, setUserData, onSubmit }) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setUserData(prev => ({ ...prev, [name]: name === 'age' || name === 'height' || name === 'weight' ? Number(value) : value }));
  };
  
  const handleGenderChange = (gender: Gender) => {
    setUserData(prev => ({...prev, gender}));
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 sticky top-8">
      <h1 className="text-2xl font-bold text-white mb-1">Calorie Tracker</h1>
      <p className="text-slate-400 mb-6">Enter your details to begin.</p>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Gender</label>
          <div className="grid grid-cols-2 gap-2 bg-slate-900/70 p-1 rounded-lg">
              <button type="button" onClick={() => handleGenderChange('male')} className={`px-4 py-2 text-sm rounded-md transition-colors duration-200 ${userData.gender === 'male' ? 'bg-cyan-500 text-white shadow-md' : 'text-slate-300 hover:bg-slate-700'}`}>Male</button>
              <button type="button" onClick={() => handleGenderChange('female')} className={`px-4 py-2 text-sm rounded-md transition-colors duration-200 ${userData.gender === 'female' ? 'bg-cyan-500 text-white shadow-md' : 'text-slate-300 hover:bg-slate-700'}`}>Female</button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <div>
                <label htmlFor="age" className="block text-sm font-medium text-slate-300 mb-1">Age</label>
                <input type="number" id="age" name="age" value={userData.age} onChange={handleInputChange} className="w-full bg-slate-900/70 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none" />
            </div>
            <div>
                <label htmlFor="weight" className="block text-sm font-medium text-slate-300 mb-1">Weight (kg)</label>
                <input type="number" id="weight" name="weight" value={userData.weight} onChange={handleInputChange} className="w-full bg-slate-900/70 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none" />
            </div>
        </div>
        
        <div>
            <label htmlFor="height" className="block text-sm font-medium text-slate-300 mb-1">Height (cm)</label>
            <input type="number" id="height" name="height" value={userData.height} onChange={handleInputChange} className="w-full bg-slate-900/70 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none" />
        </div>

        <div>
            <label htmlFor="activityLevel" className="block text-sm font-medium text-slate-300 mb-1">Activity Level</label>
            <select id="activityLevel" name="activityLevel" value={userData.activityLevel} onChange={handleInputChange} className="w-full bg-slate-900/70 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none appearance-none">
                {ACTIVITY_LEVELS.map(level => (
                    <option key={level.value} value={level.value}>{level.label}</option>
                ))}
            </select>
        </div>

        <div>
            <label htmlFor="goal" className="block text-sm font-medium text-slate-300 mb-1">Your Goal</label>
            <select id="goal" name="goal" value={userData.goal} onChange={handleInputChange} className="w-full bg-slate-900/70 border border-slate-700 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 outline-none appearance-none">
                {GOALS.map(goal => (
                    <option key={goal.value} value={goal.value}>{goal.label}</option>
                ))}
            </select>
        </div>

        <button type="submit" className="w-full bg-cyan-500 text-white font-semibold py-3 rounded-lg hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-200 shadow-lg hover:shadow-cyan-500/30">
            Calculate
        </button>
      </form>
    </div>
  );
};

export default CalculatorForm;
