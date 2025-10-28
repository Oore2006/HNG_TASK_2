// import React from 'react';
// import {Link} from 'react-router-dom';
// // import logo from '../assets/logo.png';

// const Landing = () => {
//   return (
//     <div>
//       <div style={{ textAlign: 'center', padding: '2rem'}}>
//         <img src={logo} alt="App Logo" width={100} />
//         <h1>Welcome to TicketingApp</h1>
//         <p>Mange your tickets with sure ease.</p>
//         <Link to="/login">
//             <button>Login</button>
//         </Link>
//       </div>

//     </div>
//   )
// }

// export default Landing


import React from "react";
import { Link } from "react-router-dom";

const Landing = () => {
  return (
    <div className="landing">
      <header>
        <h1>TicketApp</h1>
        <nav>
          <Link to="/auth/login">Login</Link>
        </nav>
      </header>

              <section className="hero">
        <h2>Manage and Track Support Tickets Easily</h2>
        <p>Simplify ticket management — create, update, and resolve issues fast.</p>
        <div className="buttons">
          <Link to="/auth/signup" className="btn-primary">Get Started</Link>
          <Link to="/auth/login" className="btn-secondary">Login</Link>
        </div>
      </section>

        <svg viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
            <path fill="#007bff" fill-opacity="1" d="M0,160L40,165.3C80,171,160,181,240,160C320,139,400,85,480,74.7C560,64,640,96,720,117.3C800,139,880,149,960,149.3C1040,149,1120,139,1200,122.7C1280,107,1360,85,1400,74.7L1440,64L1440,320L1400,320C1360,320,1280,320,1200,320C1120,320,1040,320,960,320C880,320,800,320,720,320C640,320,560,320,480,320C400,320,320,320,240,320C160,320,80,320,40,320L0,320Z"></path>
        </svg>


      <footer>© 2025 TicketApp — Built for HNG Internship</footer>
    </div>
  );
};

export default Landing;
