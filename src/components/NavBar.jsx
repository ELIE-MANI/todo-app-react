import { Link } from "react-router-dom";

function NavBar() {
  return ( 
<nav>
<Link to="/" className="logo">Toodles</Link>
<Link to="/" style={{marginLeft: "auto"}}>All Toodles</Link>
<Link to="/create">Create a todo</Link>
<Link to="/about">About</Link> 
  
</nav>

   );
}

export default NavBar;