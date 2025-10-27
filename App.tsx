import React, { useState, useCallback } from 'react';
import { UserData, CalculationResults, Goal, PersonalizedPlan } from './types';
import { ACTIVITY_LEVELS, GOALS } from './constants';
import { generatePlan } from './services/geminiService';
import CalculatorForm from './components/CalculatorForm';
import ResultsDisplay from './components/ResultsDisplay';
import PlanDisplay from './components/PlanDisplay';

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData>({
    age: 25,
    gender: 'male',
    height: 180,
    weight: 75,
    activityLevel: 'moderately_active',
    goal: 'maintain',
  });

  const [results, setResults] = useState<CalculationResults | null>(null);
  const [plan, setPlan] = useState<PersonalizedPlan | null>(null);
  const [isLoadingPlan, setIsLoadingPlan] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const calculateResults = useCallback(() => {
    const heightInMeters = userData.height / 100;
    const bmi = parseFloat((userData.weight / (heightInMeters * heightInMeters)).toFixed(1));

    let bmr: number;
    if (userData.gender === 'male') {
      bmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age + 5;
    } else {
      bmr = 10 * userData.weight + 6.25 * userData.height - 5 * userData.age - 161;
    }

    const activity = ACTIVITY_LEVELS.find(level => level.value === userData.activityLevel);
    const tdee = Math.round(bmr * (activity?.multiplier || 1.55));
    
    setResults({ bmi, bmr: Math.round(bmr), tdee });
    setPlan(null); // Reset plan when recalculating
    setError(null);
  }, [userData]);

  const handleGeneratePlan = async () => {
    if (!results) return;
    setIsLoadingPlan(true);
    setError(null);
    try {
      const goalLabel = GOALS.find(g => g.value === userData.goal)?.label || 'Maintain Weight';
      const activityLabel = ACTIVITY_LEVELS.find(a => a.value === userData.activityLevel)?.label || 'Moderately Active';
      
      const generatedPlan = await generatePlan({
          ...userData, 
          goal: goalLabel,
          activityLevel: activityLabel
        }, results);
      setPlan(generatedPlan);
    } catch (err) {
      setError('Failed to generate a plan. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoadingPlan(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 via-gray-800 to-slate-900 text-white flex flex-col items-center justify-center p-4 selection:bg-cyan-400/20">
      <main className="w-full max-w-4xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
        <div className="w-full lg:w-1/3 flex-shrink-0">
          <CalculatorForm 
            userData={userData}
            setUserData={setUserData}
            onSubmit={calculateResults}
          />
        </div>

        <div className="w-full lg:w-2/3 flex flex-col gap-8">
          <ResultsDisplay 
            results={results} 
            onGeneratePlan={handleGeneratePlan}
            isLoading={isLoadingPlan}
            goal={userData.goal as Goal}
          />
          {isLoadingPlan && (
            <div className="w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-6 flex items-center justify-center">
               <div className="flex flex-col items-center gap-4">
                  <svg className="animate-spin h-8 w-8 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <p className="text-slate-300">Gemini is crafting your personalized plan...</p>
              </div>
            </div>
          )}
          {error && <div className="bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-lg">{error}</div>}
          {plan && !isLoadingPlan && <PlanDisplay plan={plan} />}
        </div>
      </main>
      <footer className="text-center py-6 text-slate-500 text-sm">
        <p>Powered by React, Tailwind CSS, and Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;