
import React from 'react';
import type { ShoppingItem as ShoppingItemType } from '../types';
import ShoppingItem from './ShoppingItem';

interface ShoppingListProps {
  items: ShoppingItemType[];
  onDeleteItem: (id: string) => void;
  onUpdateItem: (item: ShoppingItemType) => void;
}

const ShoppingList: React.FC<ShoppingListProps> = ({ items, onDeleteItem, onUpdateItem }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-10 px-4 border-2 border-dashed border-slate-200 rounded-lg">
        <i className="fas fa-cart-plus text-4xl text-slate-300 mb-4"></i>
        <p className="text-slate-500">Votre liste est vide.</p>
        <p className="text-slate-400 text-sm">Ajoutez des articles pour commencer !</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map(item => (
        <ShoppingItem key={item.id} item={item} onDelete={onDeleteItem} onUpdate={onUpdateItem} />
      ))}
    </div>
  );
};

export default ShoppingList;
