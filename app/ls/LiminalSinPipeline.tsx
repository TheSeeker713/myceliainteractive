"use client";

const PIPELINE_BULLETS = [
  "Your speech goes through voice detection and Whisper speech-to-text.",
  "A language model for each character writes the reply, using Qwen3 models for the main characters.",
  "The reply is spoken with a text-to-speech model, Kokoro or Qwen3-TTS.",
  "Pipecat runs the live voice loop, and LiteLLM routes each character to its model.",
  "The engine connects to this stack over a local connection.",
] as const;

export function LiminalSinPipelineContent() {
  return (
    <>
      <h2 className="text-2xl font-semibold text-studio-text mb-3">
        How the live NPCs work
      </h2>
      <p className="text-studio-text-muted max-w-2xl mb-8 max-md:mb-4 leading-relaxed">
        Live AI agents drive the dialogue and reactions of Jason, Josh, and
        Audrey through a chain of open-weight models.
      </p>
      <ul className="grid grid-cols-1 gap-3 max-md:gap-2 max-w-4xl list-none p-0 m-0">
        {PIPELINE_BULLETS.map((bullet) => (
          <li
            key={bullet}
            className="flex gap-3 text-sm text-studio-text-muted leading-relaxed rounded-xl border border-[color:var(--theme-inner-card-border)] bg-[color:var(--theme-inner-card-bg)] p-4 max-md:p-3"
          >
            <span
              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-studio-accent"
              aria-hidden
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-studio-text-muted leading-relaxed">
        The new version is planned for Unity Engine first. It may switch to
        Unreal Engine if proper funding, such as an Epic MegaGrant, is secured.
      </p>
    </>
  );
}
