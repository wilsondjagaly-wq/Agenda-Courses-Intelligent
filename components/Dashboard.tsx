import React from 'react';
import type { ShoppingItem } from '../types';

interface DashboardProps {
  items: ShoppingItem[];
  budget: number;
  totalCost: number;
  onUpdateBudget: (newBudget: number) => void;
  onGetSuggestions: () => void;
  suggestions: string;
  isLoading: boolean;
  error: string;
}

const SuggestionCard: React.FC<{ suggestions: string }> = ({ suggestions }) => {
  const formattedSuggestions = suggestions
    .split('* ')
    .filter(s => s.trim() !== '')
    .map((s, index) => (
      <li key={index} className="flex items-start gap-3">
        <i className="fas fa-check-circle text-blue-500 mt-1.5"></i>
        <span>{s.trim()}</span>
      </li>
    ));
    
  return (
    <div className="prose prose-sm max-w-none text-slate-600 bg-blue-50 p-4 rounded-lg border border-blue-200">
      <h4 className="font-semibold text-blue-800">Conseils de l'assistant</h4>
      <ul className="space-y-2 list-none p-0">{formattedSuggestions}</ul>
    </div>
  );
};


const Dashboard: React.FC<DashboardProps> = ({ budget, totalCost, onUpdateBudget, onGetSuggestions, suggestions, isLoading, error }) => {
  const remaining = budget - totalCost;
  const progress = budget > 0 ? (totalCost / budget) * 100 : 0;
  const progressColor = progress > 100 ? 'bg-red-500' : progress > 80 ? 'bg-amber-500' : 'bg-blue-500';

  return (
    <div className="bg-white p-6 rounded-2xl shadow-lg space-y-6 sticky top-8">
      <h2 className="text-2xl font-bold text-slate-700">Mon Capital</h2>
      
      <div>
        <label htmlFor="budget" className="block text-sm font-medium leading-6 text-slate-900">Budget Total (€)</label>
        <div className="relative mt-2 rounded-md shadow-sm">
            <input
            type="number"
            id="budget"
            value={budget}
            onChange={(e) => onUpdateBudget(parseFloat(e.target.value) || 0)}
            className="block w-full rounded-md border-0 py-2.5 px-3.5 text-slate-900 ring-1 ring-inset ring-slate-300 placeholder:text-slate-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm"
            />
        </div>
      </div>

      <div className="space-y-4">
        <div className="w-full bg-slate-200 rounded-full h-2.5">
          <div className={`${progressColor} h-2.5 rounded-full transition-all duration-500`} style={{ width: `${Math.min(progress, 100)}%` }}></div>
        </div>
        <div className="flex justify-between text-sm font-medium">
          <span className="text-slate-600">Dépensé: {totalCost.toFixed(2)}€</span>
          <span className={`font-bold ${remaining < 0 ? 'text-red-600' : 'text-blue-600'}`}>
            Restant: {remaining.toFixed(2)}€
          </span>
        </div>
      </div>
      
      <div>
        <button
          onClick={onGetSuggestions}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-3 rounded-md bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <i className="fas fa-spinner fa-spin"></i>
              <span>Analyse en cours...</span>
            </>
          ) : (
            <>
              <i className="fas fa-wand-magic-sparkles"></i>
              <span>Obtenir des suggestions IA</span>
            </>
          )}
        </button>
      </div>

      <div className="min-h-[100px]">
        {error && <p className="text-sm text-red-600 bg-red-50 p-3 rounded-md">{error}</p>}
        {suggestions && <SuggestionCard suggestions={suggestions} />}
      </div>
    </div>
  );
};

export default Dashboard;