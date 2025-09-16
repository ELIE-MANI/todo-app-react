import useTodoStore from "../stores/todoStore";

function TodoCard({todo}) {
const toggleTodo = useTodoStore((state) => state.toggleTodo)
const deleteTodo = useTodoStore((state) => state.deleteTodo)
  return (
    <>
     <div className="todo-card">
   <p
   style={{textDecoration:todo.completed ? "line-through": "none"}}
   >{todo.text}</p>
   {todo.completed ? "Done" :  <button onClick={() => {toggleTodo(todo.id)}}>Mark Done</button>}
  
  
    </div>
     <button className="button" onClick={() => deleteTodo(todo.id)}>Delete</button>
     </>
    );
}

export default TodoCard;