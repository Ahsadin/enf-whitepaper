import React, { createContext, useContext, useMemo, useReducer } from 'react';

export type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  type: 'food' | 'grocery';
  extras?: string[];
  notes?: string;
  image?: string;
};

type CartState = {
  items: CartItem[];
  lastOrderId?: number;
};

type Action =
  | { type: 'add'; item: CartItem }
  | { type: 'remove'; id: number }
  | { type: 'updateQuantity'; id: number; quantity: number }
  | { type: 'setLastOrder'; orderId: number }
  | { type: 'clear' };

const CartContext = createContext<{ state: CartState; dispatch: React.Dispatch<Action> } | undefined>(
  undefined
);

const reducer = (state: CartState, action: Action): CartState => {
  switch (action.type) {
    case 'add': {
      const existing = state.items.find((i) => i.id === action.item.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === action.item.id ? { ...i, quantity: i.quantity + action.item.quantity } : i
          ),
        };
      }
      return { ...state, items: [...state.items, action.item] };
    }
    case 'remove':
      return { ...state, items: state.items.filter((i) => i.id !== action.id) };
    case 'updateQuantity':
      return {
        ...state,
        items: state.items.map((i) => (i.id === action.id ? { ...i, quantity: action.quantity } : i)),
      };
    case 'setLastOrder':
      return { ...state, lastOrderId: action.orderId };
    case 'clear':
      return { items: [], lastOrderId: state.lastOrderId };
    default:
      return state;
  }
};

export const CartProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, { items: [] });
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('Cart context must be used inside provider');
  return ctx;
};
