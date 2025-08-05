import "./Navbar.css"
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
<nav>
    <ul>
        <Link to={"/"}>Main</Link>
        <Link to={"/Create"}>Create</Link>
     
     
    </ul>
</nav>
  )
}

export default Navbar