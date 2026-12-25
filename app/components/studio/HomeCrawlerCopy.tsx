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
        Immersive interactive entertainment where the audience participates.
        Characters hear you. Stories respond in real time. The S33k3r is a
        Mycelia Interactive production and an ongoing series.
      </p>
      <h2>About</h2>
      <p>
        Mycelia Interactive LLC is an entertainment company developing original
        intellectual property across film, interactive experiences, games, and
        music. Our defining focus is real-time AI-driven response systems that
        use voice and vision: entertainment where audience behavior shapes the
        experience as it unfolds.
      </p>
      <p>
        Every project we build is original. Our own characters, our own worlds,
        no licensed IP or fan adaptations.
      </p>
      <h2>Mission</h2>
      <p>
        Our work is defined by one design principle: the audience participates.
        We build real-time AI systems where voice, vision, and behavior reshape
        narrative as it unfolds, starting with immersive interactive
        entertainment as our proving ground.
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
