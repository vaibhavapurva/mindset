import { Link } from "react-router-dom";
import "./Header.css";

const Header = () =>{
    return(
        <>
        <header>
                <div className="header">
                    <h1 className="logo"> MindSet</h1>
                    <nav>
                        <ul className="nav">
                            <li className="nav-list"> <Link to={'/'}>Home</Link></li>
                            <li className="nav-list"> <Link to={'/programs'}>Programs</Link></li>
                            <li className="nav-list"> <Link to={'/technologies'}>Technologies</Link> </li>
                            <li className="nav-list"> <Link to={'/about'}> About</Link></li>
                            <li className="nav-list"> <Link to={'/contact'}> Contact</Link></li>
                            
                            <li className="nav-list"> <Link to={'/error'}>error</Link></li>
                        </ul>
                    </nav>
                </div>
        </header>
        </>
    )
}


export default Header
