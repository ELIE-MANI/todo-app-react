import { create } from "zustand";

const useTodoStore = create ((set) => ({
  //State (our data)
todos : [],


  //Methods/functions that manipulate the data-Actions
  //adding a todo
  addTodo:(text) => set ((state) => ({todos:[...state.todos, {id: Date.now (), text: text,completed: false}]})),
  //Toggling todo status
  toggleTodo: (id) => set((state) => ({todos: state.todos.map((todo) => 
    todo.id === id ? {...todo,completed: true} : todo 
  )}))
  //deleting a todo



}))

export default useTodoStore; 