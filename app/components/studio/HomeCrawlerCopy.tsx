import { PROJECTS } from "@/app/components/studio/data";

/**
 * Homepage card text for crawlers and reviewers. The interactive card stage
 * mounts one pane at a time, so this copy stays in the initial HTML.
 */
export function HomeCrawlerCopy() {
  return (
    <section className="sr-only" aria-hidden="true">
      <h1>Mycelia Interactive LLC</h1>
      <p>
        An independent creative and media studio. We make original films,
        videos, stories, interactive experiences, games, music, and AI-powered
        projects.
      </p>
      <h2>About</h2>
      <p>
        Mycelia Interactive LLC is an independent creative and media studio. We
        make original films, video production, stories, interactive experiences,
        games, music, and AI-powered projects. That includes Studio 25 Films,
        The Adventures of Lint, The S33k3r Transmission, Altered Imagination
        Studios, DigiArtifact, Liminal Sin, and KAIA.
      </p>
      <p>
        Every project we build is original. Our own characters, our own worlds,
        no licensed IP or fan adaptations.
      </p>
      <h2>Mission</h2>
      <p>
        We make original work people can watch, follow, and enjoy, across film
        and video, storytelling, music and series, daily AI video, and
        interactive experiences. Interactive AI, including Liminal Sin and KAIA,
        is one major part of that work, alongside Studio 25 Films, The
        Adventures of Lint, The S33k3r, Altered Imagination Studios, and
        DigiArtifact.
      </p>
      <h2>Projects</h2>
      {PROJECTS.map((project) => (
        <article key={project.name}>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
        </article>
      ))}
    </section>
  );
}
