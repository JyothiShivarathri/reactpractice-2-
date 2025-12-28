
import { Link } from "react-router-dom";
const Header = () => {
    return <div className="header">
        <div className="logo-container">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbl6XJl1KiR1Q0yZXAeY-drftVYEdCw1NKGw&s" />
        </div>
        <div className="nav-items">
            <ul>
                <li>< Link to='/'>Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li>< Link to="/contact">Contactus</Link></li>
                <li>cart</li>
            </ul>
        </div>
    </div>
}
export default Header