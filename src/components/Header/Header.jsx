import "./Header.css";
import brand from "../../assets/pokemart-logo.svg";
import { Link } from "react-router-dom";
import { Navbar, Container } from "react-bootstrap";
import { Nav as HeaderNav } from "../Nav/Nav";

export const Header = () => {
    return (
        <Navbar expand="lg" className="header">
            <Container fluid>
                <Navbar.Brand as={Link} to="/">
                    <img src={brand} alt="Pokemart Logo Brand" />
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="pokemart-navbar" />

                <Navbar.Collapse id="pokemart-navbar">
                    <HeaderNav />
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};