import React from "react";
import Home from "./components/Home";
import Team from "./components/Team";
import Contact from "./components/Contact";
import mikev2 from "./images/mikev2.png"
import 'bootstrap/dist/css/bootstrap.min.css';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import icon from "./images/mikelogov2.png"
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { useState } from "react";
import FadeIn from 'react-fade-in';
import insta from "./images/insta.png";
import './App.css'

function App() {
  const [active, setActive] = useState("Home")
  const startNow = startbutton => {setActive("Contact")}

  return (
    <div >
      <Navbar collapseOnSelect expand="sm" className="bg-body-tertiary">
      <Container>
      <Navbar.Brand onClick={() => setActive("Home")}>
            <img
              src={icon}
              width="200"
              style={{ marginRight: '0.8rem' }}
              alt="Logo"
            /></Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <center><Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="ms-auto">
          </Nav>
          <Nav >
          <Nav.Link onClick={() => setActive("Home")}>Home</Nav.Link>
              <Nav.Link onClick={() => setActive("Team")}>Team</Nav.Link>
              <NavDropdown title="Resources" id="navbarScrollingDropdown" drop={'start'}>
                <NavDropdown.Item href="https://app.financial-cents.com/cp/michael-a-rivera-cpa-llc" target="_blank">Portal Link</NavDropdown.Item>
                <NavDropdown.Item href="https://www.irs.gov/" target="_blank">
                  IRS Link
                </NavDropdown.Item>
                <NavDropdown.Item href="https://www.nj.gov/treasury/taxation/" target="_blank">
                  NJ Division of Taxation
                </NavDropdown.Item>
                <NavDropdown.Item href="https://www.tax.ny.gov/" target="_blank">
                  NY Department of Taxation and Finance
                </NavDropdown.Item>
              </NavDropdown>
              <Nav.Link onClick={() => setActive("Contact")}>Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
        </center>
      </Container>
    </Navbar>
      
      <br></br>
      <FadeIn>
          
          <Container>
          <Row >
            <Col lg={6} >
              {active === "Home" && <Home startNow={startNow}/>}
              {active === "Team" && <Team />}
              {active === "Contact" && <Contact />}
              
            </Col>
            
            <Col >
              <img
                src={mikev2}
                max width="90%"
                
                height="auto"
                alt="Logo"
              />
            </Col>
            </Row>
        </Container>
       
      </FadeIn>
    </div>

  );
};

export default App;
