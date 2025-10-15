
import React, { useState, useMemo, useCallback } from 'react';
import { ShoppingItem } from './types';
import Header from './components/Header';
import AddItemForm from './components/AddItemForm';
import ShoppingList from './components/ShoppingList';
import Dashboard from './components/Dashboard';
import { getShoppingSuggestions } from './services/geminiService';

const App: React.FC = () => {
  const [items, setItems] = useState<ShoppingItem[]>([
    { id: '1', name: 'Lait d\'avoine', price: 2.5, quantity: 2 },
    { id: '2', name: 'Pain complet', price: 1.8, quantity: 1 },
    { id: '3', name: 'Avocats', price: 3.0, quantity: 3 },
  ]);
  const [budget, setBudget] = useState<number>(50);
  const [suggestions, setSuggestions] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const totalCost = useMemo(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const handleAddItem = (item: Omit<ShoppingItem, 'id'>) => {
    const newItem: ShoppingItem = { ...item, id: new Date().toISOString() };
    setItems(prevItems => [...prevItems, newItem]);
  };

  const handleDeleteItem = (id: string) => {
    setItems(prevItems => prevItems.filter(item => item.id !== id));
  };
  
  const handleUpdateItem = (updatedItem: ShoppingItem) => {
    setItems(prevItems => prevItems.map(item => item.id === updatedItem.id ? updatedItem : item));
  };


  const handleGetSuggestions = useCallback(async () => {
    setIsLoading(true);
    setError('');
    setSuggestions('');
    try {
      const result = await getShoppingSuggestions(items, budget, totalCost);
      setSuggestions(result);
    } catch (err) {
      setError('Impossible de récupérer les suggestions. Veuillez réessayer.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [items, budget, totalCost]);

  return (
    <div className="min-h-screen font-sans">
      <Header />
      <main className="container mx-auto p-4 lg:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg">
          <h2 className="text-2xl font-bold mb-6 text-slate-700">Ma liste de courses</h2>
          <AddItemForm onAddItem={handleAddItem} />
          <ShoppingList items={items} onDeleteItem={handleDeleteItem} onUpdateItem={handleUpdateItem} />
        </div>
        <div className="lg:col-span-1">
          <Dashboard
            items={items}
            budget={budget}
            totalCost={totalCost}
            onUpdateBudget={setBudget}
            onGetSuggestions={handleGetSuggestions}
            suggestions={suggestions}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
