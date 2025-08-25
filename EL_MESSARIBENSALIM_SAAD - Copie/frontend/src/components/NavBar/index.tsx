import { useNavigate } from "react-router-dom";
import "./NavBar.css"

const NavBar = () => {
    const navigate = useNavigate();

    return <nav className="navbar">
        <button onClick={() => navigate("/")}>Home</button>
        <button onClick={() => navigate("/support")}>Create a Ticket</button>
    </nav>
};

export default NavBar;