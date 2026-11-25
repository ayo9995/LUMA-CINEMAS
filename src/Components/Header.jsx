import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function Header() {
  return (
    <Navbar sticky='top' expand="lg" className="bg-black">
      <Container>
        <Navbar.Brand href="/Home">
            <img src="Luma5.png" alt="Logo" width={200} />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="/Home">Home</Nav.Link>
            <NavDropdown title="Movies" id="basic-nav-dropdown">
              <NavDropdown.Item href="#">Now Showing </NavDropdown.Item>
              <NavDropdown.Item href="#">
                Coming Soon
              </NavDropdown.Item>
              <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#action/3.4">
                Separated link
              </NavDropdown.Item>
            </NavDropdown>
            
            <Nav.Link href="/cinemas">Cinemas</Nav.Link>
            <Nav.Link href="/showtimes">Showtimes</Nav.Link>
            <Nav.Link href="/aboutus">About Us</Nav.Link>
             
            <Nav.Link href="/bookings">Bookings</Nav.Link>
            <Nav.Link href="/services">Services</Nav.Link>
             <Nav.Link href="/contactus">Contact Us</Nav.Link>
           <button style={{ backgroundColor: 'grey',
             color: 'white', 
             border: 'none',
              padding: '10px 20px',
               borderRadius: '5px',
                cursor: 'pointer' }}
                 >
            Book Now
            </button>  

            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;