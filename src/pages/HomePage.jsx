import NavBar from "../components/NavBar";
import useTodoStore from "../stores/todoStore";
import TodoCard from "./TodoCard";


function HomePage() {
const todos = useTodoStore((state) => state.todos)
console.log (todos)

  return ( 
    <>
    <NavBar />
    <h1>Todos</h1>
   {todos.map ((todo) => (
    <TodoCard key={todo.id} todo ={todo}/>
   ))}
    
    
    
    
    </>
   );
}

export default HomePage;