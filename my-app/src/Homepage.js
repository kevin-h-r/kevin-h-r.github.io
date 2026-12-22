import { useEffect } from 'react';
import catHeader from './cat-header.png';
import './Homepage.css';
import { Link, useLocation } from 'react-router-dom';
import { work, projects } from './content.js';

// Turns [label](url) in the text into a link.
function withLinks(text) {
  return text.split(/(\[[^\]]+\]\([^)\s]+\))/).map((part) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    return match
      ? <a key={part} href={match[2]} target="_blank" rel="noreferrer">{match[1]}</a>
      : part;
  });
}

function Entries({ items }) {
  return items.map((item) => (
    <article className="story reveal" key={item.title}>
      <h3>{withLinks(item.title)}</h3>
      <p>{withLinks(item.text)}</p>
    </article>
  ));
}

function Homepage() {
  const { hash } = useLocation();

  // Lets links like /#projects open at that section.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  // Text floats in the first time you scroll to it, then stays.
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"/>

      <div className="page">
        <header className="hello">
          <div className="hello-inner">
            <h1>Hi, I’m Kevin</h1>
            <Link to="/gallery" className="cat-link">
              <img className="cat" src={catHeader} alt="Gallery"/>
            </Link>
          </div>
        </header>

        <main className="content">
          <section id="about" className="intro reveal">
            <p>
              I'm a Computer Engineering major at the University of Washington.
              I love focusing on building scalable systems with thoughtful design.
            </p>
            <p>
              Outside of school, I enjoy playing board games with my friends and family,
              spending time playing with my cats, and love trying new foods.
            </p>
          </section>

          <section id="work">
            <h2 className="reveal">Work</h2>
            <Entries items={work}/>
          </section>

          <section id="projects">
            <h2 className="reveal">Projects</h2>
            <Entries items={projects}/>
          </section>

          <section id="contact">
            <h2 className="reveal">Contact</h2>
            <p className="contact reveal">
              <a href="mailto:hernandez2700.k@gmail.com">Email</a>
              <a href="https://www.linkedin.com/in/kevin-hernandez-ramos" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://drive.google.com/file/d/1BxMUV7oJeT57csYIJyCl3VBeV8sZTLfT/view?usp=sharing" target="_blank" rel="noreferrer">Resume</a>
            </p>
          </section>
        </main>
      </div>
    </>
  );
}

export default Homepage;
