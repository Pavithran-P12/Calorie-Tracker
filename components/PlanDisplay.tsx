import React, { useState } from 'react';
import { PersonalizedPlan, Meal } from '../types';

const Section: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="bg-slate-900/50 rounded-xl overflow-hidden">
        <div className="flex items-center gap-3 bg-slate-800/50 p-4 border-b border-slate-700">
            {icon}
            <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <div className="p-4 md:p-6">
            {children}
        </div>
    </div>
);

const MealPlan: React.FC<{ meals: Meal[] }> = ({ meals }) => {
    const [activeTab, setActiveTab] = useState(meals[0]?.name || 'Breakfast');
    const activeMeal = meals.find(meal => meal.name === activeTab);

    return (
        <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
                {meals.map(meal => (
                    <button
                        key={meal.name}
                        onClick={() => setActiveTab(meal.name)}
                        className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors duration-200 ${
                            activeTab === meal.name ? 'bg-cyan-500 text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                    >
                        {meal.name}
                    </button>
                ))}
            </div>
            {activeMeal && (
                 <div className="bg-slate-800/50 rounded-lg p-4 animate-fade-in">
                    <ul className="space-y-2 mb-4">
                        {activeMeal.items.map((item, index) => (
                             <li key={index} className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                                <span className="text-slate-300">{item}</span>
                            </li>
                        ))}
                    </ul>
                    <div className="flex justify-around text-center border-t border-slate-700 pt-3">
                        <div>
                            <p className="text-xs text-slate-400">Protein</p>
                            <p className="font-bold text-white">{activeMeal.macros.protein}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400">Carbs</p>
                            <p className="font-bold text-white">{activeMeal.macros.carbs}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400">Fat</p>
                            <p className="font-bold text-white">{activeMeal.macros.fat}</p>
                        </div>
                    </div>
                 </div>
            )}
        </div>
    )
}

const PlanDisplay: React.FC<{ plan: PersonalizedPlan }> = ({ plan }) => {
    const { caloricTarget, mealPlan, fitnessPlan, tips } = plan;

    return (
        <div className="w-full bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-2xl p-4 md:p-6 animate-fade-in">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Your Personalized Gemini Plan</h2>
            
            <div className="space-y-6">
                {/* Caloric Target */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-cyan-500/30 rounded-xl p-6 text-center shadow-lg">
                    <p className="text-slate-300 font-medium">Daily Caloric Target</p>
                    <p className="text-5xl font-bold text-cyan-400 my-2">{caloricTarget.target}</p>
                    <p className="text-sm text-slate-400">{caloricTarget.explanation}</p>
                </div>

                {/* Meal Plan */}
                <Section title="Meal Plan" icon={<svg className="w-6 h-6 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h8a1 1 0 001-1z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 10v5a1 1 0 01-1 1h-4a1 1 0 01-1-1v-5a1 1 0 011-1h4a1 1 0 011 1z" /></svg>}>
                    <MealPlan meals={mealPlan} />
                </Section>

                {/* Fitness Plan */}
                <Section title="Fitness Plan" icon={<svg className="w-6 h-6 text-cyan-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 7a1 1 0 00-1 1v4a1 1 0 001 1h6a1 1 0 001-1V8a1 1 0 00-1-1H7z" clipRule="evenodd" /></svg>}>
                   <div className="space-y-4">
                        {fitnessPlan.warmup?.length > 0 && <div className="bg-slate-800/50 rounded-lg p-4">
                            <h4 className="font-semibold text-cyan-400 mb-2">Warm-up</h4>
                            <ul className="list-disc list-inside text-slate-300 space-y-1">
                                {fitnessPlan.warmup.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>}
                         <div className="bg-slate-800/50 rounded-lg p-4">
                            <h4 className="font-semibold text-cyan-400 mb-3">Workout</h4>
                            <div className="space-y-3">
                                {fitnessPlan.workout.map((ex, i) => (
                                    <div key={i} className="grid grid-cols-3 gap-2 items-center text-sm">
                                        <p className="col-span-2 font-medium text-white">{ex.name}</p>
                                        <div className="col-span-1 text-right">
                                            <span className="font-semibold text-slate-300">{ex.sets}</span>
                                            <span className="text-slate-400"> / </span>
                                            <span className="text-slate-300">{ex.reps}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        {fitnessPlan.cooldown?.length > 0 && <div className="bg-slate-800/50 rounded-lg p-4">
                            <h4 className="font-semibold text-cyan-400 mb-2">Cool-down</h4>
                             <ul className="list-disc list-inside text-slate-300 space-y-1">
                                {fitnessPlan.cooldown.map((item, i) => <li key={i}>{item}</li>)}
                            </ul>
                        </div>}
                   </div>
                </Section>

                {/* Tips */}
                 <Section title="Pro Tips" icon={<svg className="w-6 h-6 text-cyan-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor"><path d="M10 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM4 8a1 1 0 011 1v1a1 1 0 11-2 0V9a1 1 0 011-1zM15 8a1 1 0 011 1v1a1 1 0 11-2 0V9a1 1 0 011-1zM10 12a1 1 0 00-1 1v1a1 1 0 002 0v-1a1 1 0 00-1-1zM4 14a1 1 0 100-2 1 1 0 000 2zM16 14a1 1 0 100-2 1 1 0 000 2z" /><path fillRule="evenodd" d="M10 20c-.552 0-1-.448-1-1s.448-1 1-1 1 .448 1 1-.448 1-1 1zM4 5a1 1 0 100-2 1 1 0 000 2zM16 5a1 1 0 100-2 1 1 0 000 2zM8 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1zM12 2a1 1 0 00-1 1v1a1 1 0 002 0V3a1 1 0 00-1-1z" clipRule="evenodd" /></svg>}>
                    <ul className="space-y-2">
                        {tips.map((tip, i) => (
                           <li key={i} className="flex items-start gap-3">
                                <svg className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                <span className="text-slate-300">{tip}</span>
                            </li>
                        ))}
                    </ul>
                </Section>
            </div>
            {/* Fix: Replaced non-standard `style jsx` tag with a standard `style` tag to resolve React TypeScript error. The `jsx` attribute is specific to frameworks like Next.js and is not supported in this setup. */}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default PlanDisplay;