import React, { useState } from 'react';
import UserForm from './components/UserForm';
import DietDisplay from './components/DietDisplay';
import { UserProfile, WeeklyDietPlan } from './types';
import { generateDietPlan } from './services/geminiService';

const App: React.FC = () => {
  const [dietPlan, setDietPlan] = useState<WeeklyDietPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (userData: UserProfile) => {
    setIsLoading(true);
    setError(null);
    try {
      const generatedPlan = await generateDietPlan(userData);
      setDietPlan(generatedPlan);
    } catch (err) {
      setError("Ocorreu um erro ao gerar sua dieta. Verifique sua chave de API ou tente novamente mais tarde.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setDietPlan(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-green-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center text-white font-bold">
                NP
              </div>
              <span className="text-xl font-bold text-slate-800 tracking-tight">NutriPlan<span className="text-brand-500">AI</span></span>
            </div>
            {dietPlan && (
              <button onClick={handleReset} className="text-sm font-medium text-slate-600 hover:text-brand-600">
                Novo Plano
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {error && (
          <div className="max-w-2xl mx-auto mb-8 bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {!dietPlan ? (
          <div className="transition-all duration-500 ease-in-out">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
                Sua Dieta Personalizada <br/>
                <span className="text-brand-600">Em Segundos</span>
              </h1>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Utilize inteligência artificial para criar um plano alimentar completo, 
                adaptado ao seu corpo, rotina e objetivos.
              </p>
            </div>
            <UserForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </div>
        ) : (
          <DietDisplay plan={dietPlan} onReset={handleReset} />
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-6xl mx-auto px-4 py-8 text-center text-slate-500 text-sm">
          <p>&copy; {new Date().getFullYear()} NutriPlan AI.</p>
          <p className="mt-2 text-xs text-slate-400">Este aplicativo fornece sugestões baseadas em IA e não substitui o aconselhamento médico profissional.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;