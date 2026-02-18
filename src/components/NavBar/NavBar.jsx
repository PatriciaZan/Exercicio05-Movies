import { NavLink } from "react-router-dom";
import Search from "../Search/Search";
import { useType } from "../../context/TypeContext";

import MovifyLogo from "../../assets/Movify-icon.png";

import "./navBar.css";

export default function NavBar() {
  const { type } = useType();
  return (
    <nav className="navBar-container">
      <ul className="navBar-ul">
        <img src={MovifyLogo} alt="Movify Icon" className="navBar-logo" />
        <NavLink to="/">Movies</NavLink>
        <NavLink to="/series">Series</NavLink>
        <NavLink to="/animes">Animes</NavLink>
        <Search type={type} />
      </ul>
    </nav>
  );
}
