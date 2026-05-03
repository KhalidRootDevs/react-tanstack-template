import { Store } from '@tanstack/store';

/**
 * Todo store example using TanStack Store
 * Demonstrates managing a complex data structure with derived state
 */

export interface Todo {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: number;
  dueDate?: number;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
}

interface TodoState {
  todos: Todo[];
  filter: 'all' | 'active' | 'completed';
  sortBy: 'createdAt' | 'dueDate' | 'priority';
}

// Create todo store
export const todoStore = new Store<TodoState>({
  todos: [],
  filter: 'all',
  sortBy: 'createdAt',
});

// Utility function
const generateId = () => Math.random().toString(36).substr(2, 9);

// Actions
export const todoActions = {
  // Add a new todo
  addTodo: (
    title: string,
    options?: {
      description?: string;
      dueDate?: number;
      priority?: 'low' | 'medium' | 'high';
      tags?: string[];
    }
  ) => {
    const todo: Todo = {
      id: generateId(),
      title,
      description: options?.description,
      completed: false,
      createdAt: Date.now(),
      dueDate: options?.dueDate,
      priority: options?.priority || 'medium',
      tags: options?.tags || [],
    };

    todoStore.setState((state) => ({
      todos: [todo, ...state.todos],
    }));

    return todo;
  },

  // Update a todo
  updateTodo: (id: string, updates: Partial<Todo>) => {
    todoStore.setState((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, ...updates } : todo
      ),
    }));
  },

  // Toggle todo completion
  toggleTodo: (id: string) => {
    todoStore.setState((state) => ({
      todos: state.todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      ),
    }));
  },

  // Delete a todo
  deleteTodo: (id: string) => {
    todoStore.setState((state) => ({
      todos: state.todos.filter((todo) => todo.id !== id),
    }));
  },

  // Set filter
  setFilter: (filter: 'all' | 'active' | 'completed') => {
    todoStore.setState({ filter });
  },

  // Set sort
  setSortBy: (sortBy: 'createdAt' | 'dueDate' | 'priority') => {
    todoStore.setState({ sortBy });
  },

  // Get filtered and sorted todos
  getFilteredTodos: () => {
    const state = todoStore.state;
    let filtered = state.todos;

    // Apply filter
    if (state.filter === 'active') {
      filtered = filtered.filter((t) => !t.completed);
    } else if (state.filter === 'completed') {
      filtered = filtered.filter((t) => t.completed);
    }

    // Apply sort
    const sorted = [...filtered].sort((a, b) => {
      switch (state.sortBy) {
        case 'dueDate':
          return (a.dueDate || Infinity) - (b.dueDate || Infinity);
        case 'priority': {
          const priorityOrder = { high: 0, medium: 1, low: 2 };
          return priorityOrder[a.priority] - priorityOrder[b.priority];
        }
        case 'createdAt':
        default:
          return b.createdAt - a.createdAt;
      }
    });

    return sorted;
  },

  // Get statistics
  getStats: () => {
    const state = todoStore.state;
    const total = state.todos.length;
    const completed = state.todos.filter((t) => t.completed).length;
    const active = total - completed;

    return { total, completed, active };
  },

  // Clear completed todos
  clearCompleted: () => {
    todoStore.setState((state) => ({
      todos: state.todos.filter((t) => !t.completed),
    }));
  },

  // Get current state
  getState: () => todoStore.state,

  // Subscribe to changes
  subscribe: (listener: (state: TodoState) => void) => {
    return todoStore.subscribe(
      (state) => state,
      listener
    );
  },
};
