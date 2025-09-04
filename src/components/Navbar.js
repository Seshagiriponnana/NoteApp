import { NavLink } from "react-router-dom"
import './Navbar.css';
export function Navbar()
{
    return(
        <div className="navbar">
            <div><h2>Note App</h2></div>
           <div className="navLinks"> <NavLink  to='/' className={({isActive})=>(isActive?"activeLink":"inActiveLink")} >Home</NavLink>
            <NavLink to='/allnotes'  className={({isActive})=>(isActive?"activeLink":"inActiveLink")}>allNotes</NavLink></div>
        </div>
    )
}