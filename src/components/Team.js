import React from 'react';
import Col from 'react-bootstrap/Col';
import banner from "../images/banner.png"
import FadeIn from 'react-fade-in';
import Container from 'react-bootstrap/Container';

class Team extends React.Component {
  render() {
    return (
      <div>
      <FadeIn>
        <Col >
          <center><h1><strong>About Michael A. Rivera, CPA</strong></h1></center>
          <br></br>
          <h5>Accounting runs in my family. My grandfather, mother and uncle all worked in the industry. I grew up around people who took pride in their work and treated clients like people. I followed their path, graduating from Rowan University in 2009 and becoming a licensed CPA in New York and New Jersey.</h5>
          <br></br>
          <h5>
          I prepare almost every type of tax return. That includes individual returns, S corporations, partnerships and multi-member LLCs, C corporations, trusts and estates, nonprofit organizations, and so on. Whether you are a family with a straightforward return, a small business owner, or an executor settling an estate, I make sure everything is filed accurately and on time. If you have a tax question before a big decision or something comes up mid-year, you can always call me directly.</h5>
          <br></br>
          <h5>I have built my firm around the things clients tell me they value most: responsiveness, easy to understand explanations and deadlines that are actually met.
          </h5>
          <br></br>
          <h5>My office is in New Providence, New Jersey, and I welcome the opportunity to meet you!</h5>
        </Col>
      </FadeIn>
      </div>
    )
  }
}

export default Team;