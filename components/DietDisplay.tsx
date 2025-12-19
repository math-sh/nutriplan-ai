import React from 'react';
import { WeeklyDietPlan } from '../types';
import { downloadICS } from '../services/calendarService';

interface DietDisplayProps {
  plan: WeeklyDietPlan;
  onReset: () => void;
}

const DietDisplay: React.FC<DietDisplayProps> = ({ plan, onReset }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 text-center">
        <h2 className="text-3xl font-bold text-brand-800 mb-4">Seu Plano Nutricional</h2>
        <p className="text-slate-600 text-lg leading-relaxed">{plan.introduction}</p>
        
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => downloadICS(plan)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition shadow-lg shadow-blue-500/20"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
            </svg>
            Adicionar ao Google Agenda
          </button>
          
          <button
            onClick={onReset}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold transition"
          >
            Criar Nova Dieta
          </button>
        </div>
      </div>

      {/* Tips */}
      <div className="bg-brand-50 p-6 rounded-xl border border-brand-100">
        <h3 className="font-bold text-brand-800 text-lg mb-3 flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011 1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1h4v1a2 2 0 11-4 0zM12 14c.015-.34.208-.646.477-.859a4 4 0 10-4.954 0c.27.213.462.519.476.859h4.002z" />
          </svg>
          Dicas Essenciais
        </h3>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {plan.tips.map((tip, idx) => (
            <li key={idx} className="flex items-start gap-2 text-brand-900 text-sm">
              <span className="text-brand-500 font-bold">•</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Weekly Plan */}
      <div className="space-y-6">
        {plan.weeklyPlan.map((day, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden border border-slate-200">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex flex-wrap justify-between items-center gap-4">
              <h3 className="text-xl font-bold text-slate-800">{day.dayOfWeek}</h3>
              <div className="flex gap-4 text-sm text-slate-600 bg-white px-4 py-2 rounded-lg shadow-sm">
                <span className="font-semibold text-brand-600">{day.totalCalories} kcal</span>
                <span>•</span>
                <span>P: {day.macros.protein}</span>
                <span>C: {day.macros.carbs}</span>
                <span>G: {day.macros.fats}</span>
              </div>
            </div>
            
            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {day.meals.map((meal, mIndex) => (
                <div key={mIndex} className="bg-slate-50 p-4 rounded-lg border border-slate-100 hover:border-brand-200 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-bold text-brand-600 uppercase tracking-wide bg-brand-100 px-2 py-1 rounded">
                      {meal.time || `Refeição ${mIndex + 1}`}
                    </span>
                    <span className="text-xs text-slate-500 font-medium">{meal.calories} kcal</span>
                  </div>
                  <h4 className="font-bold text-slate-800 mb-1">{meal.name}</h4>
                  <p className="text-slate-600 text-sm">{meal.description}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DietDisplay;