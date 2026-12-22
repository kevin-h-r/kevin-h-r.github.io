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
    <article className="story reveal" key={item.text}>
      <div className="story-heading">
        <h3>{withLinks(item.title)}</h3>
        {item.years && <span className="years">{item.years}</span>}
      </div>
      <p>{withLinks(item.text)}</p>
    </article>
  ));
}

function Intro() {
  return (
    <section className="intro reveal">
      <p>
        I'm a Computer Engineering major at the University of Washington.
        I love focusing on building scalable systems with thoughtful design.
      </p>
      <p>
        Outside of school, I enjoy playing board games with my friends and family,
        spending time playing with my cats, and love trying new foods.
      </p>
    </section>
  );
}

function Contact() {
  return (
    <p className="contact reveal">
      <a className="link" href="mailto:hernandez2700.k@gmail.com">Email</a>
      <a className="link" href="https://www.linkedin.com/in/kevin-hernandez-ramos" target="_blank" rel="noreferrer">LinkedIn</a>
      <a className="link" href="https://drive.google.com/file/d/1BxMUV7oJeT57csYIJyCl3VBeV8sZTLfT/view?usp=sharing" target="_blank" rel="noreferrer">Resume</a>
    </p>
  );
}

// Each section opens from its link in the header, at /#work, /#projects or /#contact.
const sections = [
  { id: 'work', name: 'Work', content: <Entries items={work}/> },
  { id: 'projects', name: 'Projects', content: <Entries items={projects}/> },
  { id: 'contact', name: 'Contact', content: <Contact/> },
];

function Homepage() {
  const { hash } = useLocation();
  const current = sections.find((section) => hash === `#${section.id}`);

  // Text floats in the first time you scroll to it, then stays.
  useEffect(() => {
    window.scrollTo(0, 0);
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [current]);

  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com"/>
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/>
      <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet"/>

      <div className="page">
        <header className="hello">
          <h1><Link to="/">Hi, I’m Kevin!</Link></h1>
          <nav>
            {sections.map((section) => (
              <Link
                key={section.id}
                className="link"
                to={`/#${section.id}`}
                aria-current={section === current ? 'page' : undefined}
              >
                {section.name}
              </Link>
            ))}
          </nav>
          <Link to="/gallery" className="cat-link">
            <img className="cat" src={catHeader} alt="Gallery"/>
          </Link>
        </header>

        <main className="content" key={current?.id}>
          {current ? (
            <section>
              <h2 className="reveal">{current.name}</h2>
              {current.content}
            </section>
          ) : <Intro/>}
        </main>
      </div>
    </>
  );
}

export default Homepage;
