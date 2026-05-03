# State Management with TanStack Store

This guide covers using TanStack Store for global state management across your application.

## Overview

TanStack Store is a lightweight, framework-agnostic state management library that provides:
- Simple, intuitive API
- Small bundle size (~1KB)
- TypeScript support
- Synchronous and async operations
- No boilerplate

## Installation

Already installed! Check `package.json`:
```json
"@tanstack/store": "^0.11.0"
```

## Getting Started

### Basic Store

```tsx
import { Store } from '@tanstack/store';

// Define state interface
interface CounterState {
  count: number;
}

// Create a store with initial state
const counterStore = new Store<CounterState>({
  count: 0,
});

// Get current state
console.log(counterStore.state); // { count: 0 }

// Update state
counterStore.setState({
  count: 1,
});

// Update state with previous state
counterStore.setState((state) => ({
  count: state.count + 1,
}));
```

## Core Concepts

### Store Creation

```tsx
const store = new Store<StateType>(initialState);
```

### State Getters

```tsx
// Get current state
const state = store.state;

// Get specific selector
const count = store.state.count;
```

### State Setters

```tsx
// Set entire state
store.setState({ count: 5 });

// Set with updater function (access previous state)
store.setState((state) => ({
  count: state.count + 1,
}));

// Partial update
store.setState((state) => ({
  ...state,
  count: state.count + 1,
}));
```

### Subscriptions

```tsx
// Subscribe to state changes
const unsubscribe = store.subscribe(
  (state) => state, // selector (optional)
  (state) => {      // listener
    console.log('State changed:', state);
  }
);

// Unsubscribe
unsubscribe();

// Subscribe to specific property
store.subscribe(
  (state) => state.count, // only watch count
  (count) => {
    console.log('Count changed:', count);
  }
);
```

## Store Patterns

### Actions Pattern

Define actions alongside the store for cleaner code:

```tsx
import { Store } from '@tanstack/store';

interface CounterState {
  count: number;
  history: number[];
}

const counterStore = new Store<CounterState>({
  count: 0,
  history: [],
});

export const counterActions = {
  increment: () => {
    counterStore.setState((state) => ({
      count: state.count + 1,
      history: [...state.history, state.count + 1],
    }));
  },

  decrement: () => {
    counterStore.setState((state) => ({
      count: state.count - 1,
      history: [...state.history, state.count - 1],
    }));
  },

  reset: () => {
    counterStore.setState({
      count: 0,
      history: [],
    });
  },

  getState: () => counterStore.state,
};

// Usage
counterActions.increment();
counterActions.decrement();
```

## Built-in Examples

The project includes three example stores:

### 1. Counter Store
**File**: `lib/stores/examples/counterStore.ts`

Simple counter with increment, decrement, and history.

```tsx
import { counterStore, counterActions } from '@/lib/stores/examples';

// Add to counter
counterActions.increment();
counterActions.addAmount(5);

// View state
console.log(counterActions.getState());

// Reset
counterActions.reset();
```

### 2. Notification Store
**File**: `lib/stores/examples/notificationStore.ts`

Manage a list of notifications with auto-dismiss.

```tsx
import { notificationActions } from '@/lib/stores/examples';

// Add notifications with different types
notificationActions.success('Operation completed!');
notificationActions.error('Something went wrong');
notificationActions.warning('Please review this');
notificationActions.info('FYI: Something happened');

// Manual removal
const id = notificationActions.add('Custom message', 'info', 5000);
notificationActions.remove(id);

// Clear all
notificationActions.clearAll();
```

### 3. Todo Store
**File**: `lib/stores/examples/todoStore.ts`

Complex state with filtering, sorting, and derived state.

```tsx
import { todoActions } from '@/lib/stores/examples';

// Add todos
todoActions.addTodo('Learn TanStack Store', {
  description: 'Build state management skills',
  priority: 'high',
  dueDate: Date.now() + 86400000,
  tags: ['learning', 'tanstack'],
});

// Toggle completion
todoActions.toggleTodo(todoId);

// Filter and sort
todoActions.setFilter('active');
todoActions.setSortBy('priority');
const filtered = todoActions.getFilteredTodos();

// Get stats
const stats = todoActions.getStats();
```

## Using in Components

### React Components

```tsx
'use client';

import { useEffect, useState } from 'react';
import { counterStore, counterActions } from '@/lib/stores/examples';

export function CounterComponent() {
  const [count, setCount] = useState(counterStore.state.count);

  useEffect(() => {
    // Subscribe to count changes
    return counterStore.subscribe(
      (state) => state.count,
      (newCount) => setCount(newCount)
    );
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => counterActions.increment()}>
        Increment
      </button>
      <button onClick={() => counterActions.decrement()}>
        Decrement
      </button>
    </div>
  );
}
```

### Custom Hook Pattern

```tsx
import { useEffect, useState } from 'react';
import { counterStore, counterActions } from '@/lib/stores/examples';

export function useCounter() {
  const [state, setState] = useState(counterStore.state);

  useEffect(() => {
    return counterStore.subscribe(
      (state) => state,
      setState
    );
  }, []);

  return {
    count: state.count,
    history: state.history,
    increment: counterActions.increment,
    decrement: counterActions.decrement,
    addAmount: counterActions.addAmount,
    reset: counterActions.reset,
  };
}

// Usage in component
export function MyComponent() {
  const { count, increment } = useCounter();

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={increment}>+1</button>
    </div>
  );
}
```

### With Selectors (Derived State)

```tsx
// Selector function to derive state
const selectCountGreaterThan = (threshold: number) => (state: CounterState) =>
  state.count > threshold;

const store = new Store({ count: 5 });

store.subscribe(
  selectCountGreaterThan(3),
  (isGreater) => {
    console.log('Count > 3?', isGreater); // true
  }
);
```

## Async Operations

### Async State Updates

```tsx
import { Store } from '@tanstack/store';

interface UserState {
  user: { id: string; name: string } | null;
  isLoading: boolean;
  error: string | null;
}

const userStore = new Store<UserState>({
  user: null,
  isLoading: false,
  error: null,
});

export const userActions = {
  fetchUser: async (id: string) => {
    userStore.setState({ isLoading: true, error: null });

    try {
      const response = await fetch(`/api/users/${id}`);
      const user = await response.json();

      userStore.setState({
        user,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      userStore.setState({
        user: null,
        isLoading: false,
        error: error.message,
      });
    }
  },
};

// Usage
await userActions.fetchUser('123');
```

## Best Practices

### Do's
✓ Keep stores focused and single-responsibility  
✓ Use selectors for derived state  
✓ Organize actions with the store  
✓ Use TypeScript for type safety  
✓ Subscribe and unsubscribe properly  
✓ Use custom hooks for component integration  

### Don'ts
✗ Don't mutate state directly (always use setState)  
✗ Don't store too much derived state  
✗ Don't forget to unsubscribe in useEffect  
✗ Don't create stores inside components  
✗ Don't over-complicate selectors  

## Comparison with Alternatives

| Feature | TanStack Store | Redux | Zustand | Jotai |
|---------|---|---|---|---|
| Bundle Size | ~1KB | ~14KB | ~2KB | ~3KB |
| Learning Curve | Very Easy | Steep | Easy | Medium |
| Boilerplate | Minimal | High | Low | Very Low |
| Framework Agnostic | Yes | Yes | Yes | No |
| TypeScript Support | Excellent | Good | Good | Excellent |
| DevTools | Basic | Excellent | Good | Good |

## Migration from Auth Context

The existing `AuthProvider` in `lib/stores/auth.tsx` could be converted to TanStack Store:

### Current (Context API)
```tsx
const { user, login, logout } = useAuth();
```

### With TanStack Store
```tsx
import { authStore, authActions } from '@/lib/stores';

// In component
const [user, setUser] = useState(authStore.state.user);

useEffect(() => {
  return authStore.subscribe(
    (state) => state.user,
    setUser
  );
}, []);

// Or with custom hook
const { user, login, logout } = useAuth();
```

## Project Structure

```
lib/stores/
├── auth.tsx                    # Auth context (existing)
├── examples/
│   ├── counterStore.ts        # Counter example
│   ├── notificationStore.ts   # Notification example
│   ├── todoStore.ts           # Todo example (with derived state)
│   └── index.ts               # Exports
└── README.md                  # Detailed documentation
```

## Common Patterns

### Undo/Redo Pattern

```tsx
interface State {
  value: string;
  history: string[];
  historyIndex: number;
}

const store = new Store<State>({
  value: '',
  history: [''],
  historyIndex: 0,
});

export const actions = {
  setValue: (value: string) => {
    store.setState((state) => ({
      value,
      history: [...state.history.slice(0, state.historyIndex + 1), value],
      historyIndex: state.historyIndex + 1,
    }));
  },

  undo: () => {
    store.setState((state) => {
      const newIndex = Math.max(0, state.historyIndex - 1);
      return {
        value: state.history[newIndex],
        historyIndex: newIndex,
      };
    });
  },

  redo: () => {
    store.setState((state) => {
      const newIndex = Math.min(
        state.history.length - 1,
        state.historyIndex + 1
      );
      return {
        value: state.history[newIndex],
        historyIndex: newIndex,
      };
    });
  },
};
```

### Middleware Pattern

```tsx
// Create a middleware wrapper
function withLogging(store: Store<State>) {
  const originalSetState = store.setState;

  store.setState = (updater) => {
    console.log('Before:', store.state);
    originalSetState(updater);
    console.log('After:', store.state);
  };
}

// Use it
withLogging(myStore);
```

## Testing

```tsx
import { counterStore, counterActions } from '@/lib/stores/examples';

describe('Counter Store', () => {
  beforeEach(() => {
    counterActions.reset();
  });

  it('should increment counter', () => {
    counterActions.increment();
    expect(counterStore.state.count).toBe(1);
  });

  it('should decrement counter', () => {
    counterActions.decrement();
    expect(counterStore.state.count).toBe(-1);
  });

  it('should track history', () => {
    counterActions.increment();
    counterActions.increment();
    expect(counterStore.state.history).toEqual([1, 2]);
  });
});
```

## Debugging

### Logging State Changes

```tsx
// Subscribe to all changes
store.subscribe(
  (state) => state,
  (state) => {
    console.log('[Store Update]', state);
  }
);
```

### DevTools Integration

For more advanced debugging, consider adding DevTools:

```tsx
// Create store with logging
function createDebugStore<T>(initialState: T) {
  const store = new Store(initialState);

  // Log every state change
  store.subscribe(
    (state) => state,
    (state) => {
      console.group('Store Update');
      console.table(state);
      console.groupEnd();
    }
  );

  return store;
}
```

## Resources

- **Official Docs**: https://tanstack.com/store
- **GitHub**: https://github.com/TanStack/store
- **Examples in Project**: `lib/stores/examples/`
- **Auth Store**: `lib/stores/auth.tsx`

## Next Steps

1. Study the three example stores
2. Try using `useCounter` hook in a component
3. Create your own store (e.g., theme store)
4. Replace prop drilling with store subscriptions
5. Integrate with forms and tables

---

TanStack Store provides a simple yet powerful way to manage global state without the complexity of Redux or other heavy solutions!

