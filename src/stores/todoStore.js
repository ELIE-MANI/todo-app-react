import { create } from "zustand";


const storedTodos = JSON.parse(localStorage.getItem('todos') || "[]");

const useTodoStore = create ((set) => ({
  //State (our data)
todos : storedTodos,


  //Methods/functions that manipulate the data-Actions
  //adding a todo
  addTodo:(text) => set ((state) => 
    {const newTodos=[...state.todos, {id: Date.now (), text: text,completed: false}];
    
    localStorage.setItem("todos",JSON.stringify(newTodos));

    return {todos: newTodos}
  
  }),
  //Toggling todo status
  toggleTodo: (id) => set((state) => {
    const newTodos = state.todos.map((todo) =>
      todo.id === id ? { ...todo, completed: true } : todo
    );
    localStorage.setItem("todos", JSON.stringify(newTodos));
    return { todos: newTodos };
  }),

  //deleting a todo
  //use filter to leave out the todo with that should be deleted  
  deleteTodo: (id) => set((state) => {
    const newTodos = state.todos.filter((todo) => todo.id !== id);
    localStorage.setItem("todos", JSON.stringify(newTodos));
    return { todos: newTodos };
  })
}));

export default useTodoStore; 