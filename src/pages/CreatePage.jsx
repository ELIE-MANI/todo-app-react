import { useState } from "react";
import NavBar from "../components/NavBar";
import useTodoStore from "../stores/todoStore";
import { useNavigate } from "react-router-dom";
function CreatePage() {
const [todos, setTodo] = useState("");
  const navigate = useNavigate();

const handleSubmit = (e) => {
  e.preventDefault ();
  addTodo(todos)
  setTodo("") 

  navigate ("/")
}

const addTodo = useTodoStore((state)=> state.addTodo)

  return ( 
<>
<NavBar />
<form onSubmit={handleSubmit}>
<div className="input-group">
<label htmlFor="todo">Your Todo</label>
<input onChange={(e) => {setTodo(e.target.value)}} type="text"  required value={todos}/>

</div>
<button type="submit">Add Todo</button>

</form>
</>

   );
}

export default CreatePage;