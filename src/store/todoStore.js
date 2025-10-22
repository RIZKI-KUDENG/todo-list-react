import { create } from "zustand";

export const useTodoStore = create((set, get) => ({
  todos: JSON.parse(localStorage.getItem("todos")) || [],
  done: JSON.parse(localStorage.getItem("done")) || [],
  error: null,
  isLoading: false,
  addTodo: (todo) => {
    set({ isLoading: true });
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    todos.push(todo);
    localStorage.setItem("todos", JSON.stringify(todos));
    set({ todos, isLoading: false });
  },
  toggleTask: (id) => {
    set({ isLoading: true });

    const todos = get().todos;
    const done = get().done;

    const inTodos = todos.find((t) => t.id === id);
    const inDone = done.find((t) => t.id === id);

    let newTodos = [...todos];
    let newDone = [...done];

    if (inTodos) {
      newTodos = todos.filter((t) => t.id !== id);
      newDone = [...done, { ...inTodos, isDone: true }];
    } else if (inDone) {
      newDone = done.filter((t) => t.id !== id);
      newTodos = [...todos, { ...inDone, isDone: false }];
    }

    localStorage.setItem("todos", JSON.stringify(newTodos));
    localStorage.setItem("done", JSON.stringify(newDone));

    set({ todos: newTodos, done: newDone, isLoading: false });
  },
  getTodos: () => {
    set({ isLoading: true });
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    set({ isLoading: false, todos: todos });
    return true;
  },
  getDone: () => {
    set({ isLoading: true });
    const done = JSON.parse(localStorage.getItem("done")) || [];
    set({ isLoading: false, done: done });
    return true;
  },
  deleteTask: (id) => {
    const confirmDelete = window.confirm("apakah anda yakin?");
    if (!confirmDelete) return;
    set({ isLoading: true });
    let todos = get().todos.filter((t) => t.id !== id);
    let done = get().done.filter((t) => t.id !== id);
    localStorage.setItem("todos", JSON.stringify(todos));
    localStorage.setItem("done", JSON.stringify(done));
    set({ todos, done, isLoading: false });
  },
}));
