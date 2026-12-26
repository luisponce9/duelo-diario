import { Navbar, Nav } from "react-bootstrap"
import { NavLink, Link } from "react-router-dom"

const MiNavbar = () => {
    return (
        <Navbar expand="lg" className="p-3 bg-dark d-flex justify-content-between" collapseOnSelect>
            <Navbar.Brand className="text-white"
                as={Link} to="/">
                Duelo Diario
            </Navbar.Brand>

            <Navbar.Toggle aria-controls="basic-navbar-nav" />

            <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="me-auto">
                    <Nav.Link as={NavLink} to="/" eventKey="1">
                        Home
                    </Nav.Link>

                    <Nav.Link as={NavLink} to="/stats" eventKey="2">
                        Stats
                    </Nav.Link>
                </Nav>
            </Navbar.Collapse>
        </Navbar>
    )
}

export default MiNavbar