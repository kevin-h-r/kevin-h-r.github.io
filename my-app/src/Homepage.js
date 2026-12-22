import catHeader from './cat-header.png';
import './Homepage.css';
import { Link } from 'react-router-dom';

function Homepage() {
  return (
  <>
  <link rel="preconnect" href="https://fonts.googleapis.com"/>
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
  <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"/>

  <header className="page">
      <div className="top">
        <h1 className="title">
          Kevin Hernandez-Ramos
        </h1>
        <Link to="/gallery" className="container">
          <img className="cat" src={catHeader}></img>
        </Link>
      </div>
        <div>
          <h2 className="section">Experience</h2>
          <p className="text">Work in Progress!</p>
        </div>
        <div>
          <h2 className="section">Projects</h2>
          <p className="text">Work in Progress!</p>
        </div>
        <div>
          <h2 className="section">Contact</h2>
          <div className="contact-subsection">
            <a className="link" href="https://www.linkedin.com/in/kevin-hernandez-ramos" target="_blank">LinkedIn</a>
            <a className="link" href="https://drive.google.com/file/d/1BxMUV7oJeT57csYIJyCl3VBeV8sZTLfT/view?usp=sharing" target="_blank">Resume</a>
            <a className="link" href="mailto:hernandez2700.k@gmail.com">Email</a>
          </div>
        </div>
        <div>
          <h2 className="section">About</h2>
          <p className="text">
            I'm a Computer Engineering major at the University of Washington. 
            I love focusing on building scalable systems with thoughtful design. 
            <br></br><br></br>
            Outside of school, I enjoy playing board games with my friends and family, 
            spending time playing with my cats, and love trying new foods.
          </p>
        </div>
      </header>
    </>
  );
}

export default Homepage;