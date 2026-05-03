import { Store } from '@tanstack/store';

/**
 * Simple counter store example using TanStack Store
 * Demonstrates basic state management with actions
 */

interface CounterState {
  count: number;
  history: number[];
}

// Create a store with initial state
export const counterStore = new Store<CounterState>({
  count: 0,
  history: [],
});

// Actions
export const counterActions = {
  // Increment counter
  increment: () => {
    counterStore.setState((state) => ({
      count: state.count + 1,
      history: [...state.history, state.count + 1],
    }));
  },

  // Decrement counter
  decrement: () => {
    counterStore.setState((state) => ({
      count: state.count - 1,
      history: [...state.history, state.count - 1],
    }));
  },

  // Add custom amount
  addAmount: (amount: number) => {
    counterStore.setState((state) => ({
      count: state.count + amount,
      history: [...state.history, state.count + amount],
    }));
  },

  // Reset counter
  reset: () => {
    counterStore.setState({
      count: 0,
      history: [],
    });
  },

  // Get current state
  getState: () => counterStore.state,

  // Subscribe to state changes
  subscribe: (listener: (state: CounterState) => void) => {
    return counterStore.subscribe(
      (state) => state,
      listener
    );
  },
};

// Export store state type for TypeScript
export type CounterState = typeof counterStore.__state;
