import React from 'react';
import SectionTitle from "./SectionTitle";
import { projects, profile } from "../data";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="projects-heading">
          <SectionTitle
            eyebrow="SELECTED WORK"
            title={
              <>
                Projects built<br />
                <span className="gradient-text">to solve problems.</span>
              </>
            }
            text="A selection of applications that demonstrate my development experience."
          />
          <a
            className="text-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub profile ↗
          </a>
        </div>

        <div className="project-list">
          {projects.map(project => (
            <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>

              <div className="project-main">
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="tag-list">
                  {project.stack.map(item => (
                    <span className="tag" key={item}>{item}</span>
                  ))}
                </div>

                {project.note && (
                  <small className="project-note">{project.note}</small>
                )}

                <div className="project-links">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      Live Demo ↗
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-link"
                    >
                      GitHub Repository ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}