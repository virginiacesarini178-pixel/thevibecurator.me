import { Reveal, Eyebrow } from "./Reveal";

export const HowISee = () => (
  <section
    id="how-i-see"
    data-testid="how-i-see-section"
    className="relative bg-ink py-28 sm:py-40"
  >
    <div className="max-w-7xl mx-auto px-6 sm:px-10">
      <Reveal>
        <Eyebrow>How I see</Eyebrow>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-8 font-display uppercase text-4xl sm:text-6xl lg:text-7xl tracking-wide text-cream leading-tight max-w-5xl">
          I notice what others <span className="text-gold">miss</span>.
        </h2>
      </Reveal>

      <Reveal delay={0.18}>
        <div className="mt-16 max-w-3xl space-y-7 font-serif font-light text-xl sm:text-2xl lg:text-3xl leading-[1.45] text-cream/85">
          <p>
            I once left a Burberry exhibition about trench coats
            disproportionately excited about the sound of rain.
          </p>
          <p className="text-cream/60">
            I’d barely noticed it at first. Then, somewhere between looking at
            the coats and reading about their history, I realised I could hear
            a rather miserable afternoon in London.
          </p>
          <p>It was perfect.</p>
          <p className="text-cream/60">
            I’m interested in decisions like that. Why that particular sound?
            Why there? What would the room have felt like without it?
          </p>
          <p className="text-cream/60">
            I ask myself similar questions about the way a shop assistant
            greets someone, what happens in a theatre foyer before the doors
            open, or why the most interesting part of a visitor’s journey
            sometimes ends the moment they’ve paid.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <blockquote
          data-testid="how-i-see-quote"
          className="mt-24 max-w-3xl border-l-2 border-gold/50 pl-8 sm:pl-12"
        >
          <p className="font-serif italic font-light text-2xl sm:text-4xl text-cream/90 leading-relaxed">
            “I’m particularly fond of ideas that seem obvious once somebody’s
            thought of them.”
          </p>
        </blockquote>
      </Reveal>
    </div>
  </section>
);
