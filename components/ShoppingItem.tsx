import React, { useState } from 'react';
import type { ShoppingItem } from '../types';

interface ShoppingItemProps {
  item: ShoppingItem;
  onDelete: (id: string) => void;
  onUpdate: (item: ShoppingItem) => void;
}

const ShoppingItem: React.FC<ShoppingItemProps> = ({ item, onDelete, onUpdate }) => {
  const [quantity, setQuantity] = useState(item.quantity);

  const handleQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newQuantity = parseInt(e.target.value, 10);
    if (!isNaN(newQuantity) && newQuantity > 0) {
      setQuantity(newQuantity);
      onUpdate({ ...item, quantity: newQuantity });
    } else if (e.target.value === '') {
        setQuantity(0)
    }
  };

  return (
    <div className="flex items-center justify-between bg-slate-50 p-3 rounded-lg shadow-sm transition-all hover:shadow-md hover:bg-slate-100">
      <div className="flex items-center gap-4">
        <div className="flex-grow">
          <p className="font-semibold text-slate-800">{item.name}</p>
          <p className="text-sm text-slate-500">
            {item.price.toFixed(2)}€ / unité
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <input
          type="number"
          value={quantity}
          onChange={handleQuantityChange}
          min="1"
          className="w-16 rounded-md border-slate-300 text-center text-sm focus:ring-blue-500 focus:border-blue-500"
        />
        <p className="font-bold text-lg text-blue-600 w-20 text-right">
          {(item.price * quantity).toFixed(2)}€
        </p>
        <button
          onClick={() => onDelete(item.id)}
          className="text-slate-400 hover:text-red-500 transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-red-100"
          aria-label="Supprimer l'article"
        >
          <i className="fas fa-trash-alt"></i>
        </button>
      </div>
    </div>
  );
};

export default ShoppingItem;