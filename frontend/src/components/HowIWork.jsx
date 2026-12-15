import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, Eyebrow, GoldRule, EASE } from "./Reveal";
import { SceneTag } from "./deco";
import { scrollToId } from "../lib/scroll";

const SERVICES = [
  {
    id: "audit",
    step: "01",
    descriptor: "Understand",
    name: "The Vibe Audit",
    tagline: "See what your experience is actually saying.",
    desc: [
      "A strategic investigation into how your existing physical experience is being lived, perceived and remembered.",
      "I explore the relationship between your brand, your space and the people moving through it, examining everything from sensory details and atmosphere to human interactions, emotional responses and the customer journey.",
      "I identify what works, where the experience loses coherence, which needs may be going unnoticed and where thoughtful changes could make a meaningful difference.",
      "Sometimes, the greatest opportunities lie in the smallest details.",
      "The result is a clear diagnosis and a prioritised set of recommendations to help you decide what to improve, preserve or reconsider.",
    ],
    receive: [
      "Experience Audit Report",
      "Brand & Experience Coherence Analysis",
      "Customer Journey Mapping",
      "Sensory & Atmosphere Review",
      "Emotional Journey Analysis",
      "Behavioural Insights & Customer Feedback Review",
      "Experience Gaps & Missed Opportunities",
      "Prioritised Recommendations",
      "Final Consultation",
    ],
    format:
      "Remote, using agreed documentation, photographs, video walkthroughs, available customer feedback, business data and team insights.",
    timeline: "Typically 2–3 weeks, depending on scope and available evidence.",
    bestFor:
      "Brands, retailers, theatres and cultural venues with an existing physical experience that want to understand what is happening before deciding what to change.",
  },
  {
    id: "blueprint",
    step: "02",
    descriptor: "Define",
    name: "The Vibe Blueprint",
    tagline: "Define how your world should feel.",
    desc: [
      "Every distinctive experience begins with a clear creative direction.",
      "The Vibe Blueprint translates your identity, story and ambitions into an experiential strategy.",
      "I explore the world behind your brand, the people you want to reach and the relationship you want to build with them. From there, I develop the central creative concept, emotional journey, sensory language and principles that will shape the experience.",
      "What should people feel when they enter your world? What should they discover? What will make them want to return?",
      "Together, we establish a creative foundation that guides future decisions and keeps every element connected to your identity and intentions.",
    ],
    receive: [
      "Editorial Concept Book",
      "Creative Research & Cultural References",
      "Core Experiential Concept",
      "Narrative & Emotional Framework",
      "Customer or Audience Journey",
      "Sensory Strategy",
      "Visual & Atmospheric Direction",
      "Signature Moments & Ritual Direction",
      "Experience Principles",
      "Development Recommendations",
    ],
    format:
      "Remote creative research, strategy and concept development, with collaborative review sessions.",
    timeline: "Typically 3–5 weeks, depending on scope and complexity.",
    bestFor:
      "Brands and organisations developing a new experience, evolving their physical presence or seeking a distinctive creative direction before detailed design begins.",
  },
  {
    id: "design",
    step: "03",
    descriptor: "Design",
    name: "Experience Design",
    tagline: "Create a world people can feel part of.",
    desc: [
      "This is where an idea becomes an experience.",
      "I develop original concepts and design how an experience unfolds, from the first moment of anticipation to the details people carry home with them.",
      "I consider how people move, what they encounter, what they hear, touch and discover, how they interact and how their emotions evolve throughout the journey.",
      "A sound that quietly introduces a story. A ritual that belongs exclusively to your brand. A moment of discovery that makes someone feel they have stepped into another world.",
      "From a personalised fragrance discovery ritual to a theatrical audience experience, a literary event or a fashion pop-up, every element is developed around the identity of the project and the people experiencing it.",
      "Experience Design can be commissioned independently or following The Vibe Blueprint. Where necessary, strategic development is incorporated into the scope of the project.",
      "The result is a fully developed creative concept, supported by clear guidance for the specialists responsible for its technical development and realisation.",
    ],
    receive: [
      "Complete Experience Concept",
      "Editorial Experience Design Document",
      "Creative Research & Visual References",
      "Narrative & Emotional Journey",
      "Cinematic Storyboards",
      "Concept Visualisations",
      "Spatial Journey & Experience Zones",
      "Sensory Touchpoints",
      "Sound, Scent, Lighting & Material Direction",
      "Signature Rituals & Interaction Design",
      "Pre- and Post-Experience Touchpoints",
      "Creative Briefs for Specialists",
      "Implementation Roadmap",
    ],
    additional:
      "Depending on the nature and requirements of the project, deliverables may also include interactive prototypes, narrative walkthroughs, curated sound references and conceptual visual studies.",
    format:
      "Remote concept development and creative design, with specialist collaborators involved where required.",
    formatNote:
      "Technical drawings, fabrication, production, installation and third-party services are scoped and quoted separately.",
    timeline:
      "Typically 6–10 weeks for concept development. Smaller commissions and more complex projects follow a bespoke timeline.",
    bestFor:
      "Brands, theatres, cultural institutions and creative organisations looking to develop a distinctive physical experience, event, activation, visitor journey or customer ritual.",
  },
];

const ServiceCard = ({ s, open, onToggle, index }) => (
  <Reveal delay={0.08 * index} x={index % 2 === 0 ? -28 : 28}>
    <div
      data-testid={`service-${s.id}`}
      className="group ticket-notch relative bg-cream border border-ink/15 px-6 sm:px-12 py-12 sm:py-14 shadow-[0_20px_50px_rgba(36,7,10,0.08)] hover:shadow-[0_30px_70px_rgba(36,7,10,0.16)] transition-shadow duration-700"
    >
      <span className="absolute left-3 top-8 bottom-8 border-l border-dashed border-ink/20 hidden" aria-hidden="true" />
      <div className="grid md:grid-cols-[110px_1fr] gap-6 md:gap-12">
        <div className="flex md:flex-col items-baseline md:items-start gap-4">
          <span className="font-serif text-5xl sm:text-6xl text-ink/20 group-hover:text-wine/40 transition-colors duration-700">
            {s.step}
          </span>
          <span className="deco-cut-sm border border-wine/40 bg-creammute text-wine font-mono text-[10px] font-semibold uppercase tracking-[0.28em] px-4 py-1.5">
            {s.descriptor}
          </span>
        </div>

        <div>
          <SceneTag>Scene {s.step}</SceneTag>
          <h3 className="mt-4 font-display uppercase text-2xl sm:text-4xl tracking-wide text-ink group-hover:text-wine transition-colors duration-700">
            {s.name}
          </h3>
          <p className="mt-3 font-serif text-xl sm:text-2xl text-wine/80">
            {s.tagline}
          </p>
          <div className="mt-5 max-w-2xl space-y-4">
            {s.desc.map((p, i) => (
              <p
                key={i}
                className="font-serif font-light text-ink/70 text-base sm:text-lg leading-relaxed"
              >
                {p}
              </p>
            ))}
          </div>

          <button
            data-testid={`explore-${s.id}`}
            onClick={onToggle}
            aria-expanded={open}
            className="mt-7 inline-flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-wine hover:text-ink transition-colors duration-500"
          >
            <span>{open ? "Close" : "Explore"}</span>
            <motion.span
              animate={{ rotate: open ? -90 : 0, x: open ? 0 : [0, 4, 0] }}
              transition={
                open
                  ? { duration: 0.5, ease: EASE }
                  : { x: { duration: 2.2, repeat: Infinity, ease: "easeInOut" }, rotate: { duration: 0.5 } }
              }
              className="text-base leading-none"
            >
              →
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="detail"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="overflow-hidden"
              >
                <div
                  data-testid={`service-detail-${s.id}`}
                  className="mt-10 rounded-[1.5rem] bg-ink text-cream p-8 sm:p-12 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(92,19,29,0.5),transparent_60%)]" />
                  <div className="relative z-10">
                    <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-gold/80">
                      You receive
                    </p>
                    <div className="mt-6 grid sm:grid-cols-2 gap-x-10">
                      {s.receive.map((r, i) => (
                        <motion.div
                          key={r}
                          initial={{ opacity: 0, x: -12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.5, delay: 0.15 + i * 0.06, ease: EASE }}
                          className="flex items-baseline gap-3 border-b border-goldlight/10 py-3.5"
                        >
                          <span className="text-gold text-[9px]">✦</span>
                          <span className="font-serif font-light text-cream/85 text-sm sm:text-base">
                            {r}
                          </span>
                        </motion.div>
                      ))}
                    </div>

                    {s.additional && (
                      <div className="mt-8">
                        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold/60">
                          Additional supporting materials
                        </p>
                        <p className="mt-2 font-serif font-light text-sm text-cream/85 leading-relaxed max-w-2xl">
                          {s.additional}
                        </p>
                      </div>
                    )}

                    <div className="mt-10 grid sm:grid-cols-3 gap-8">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold/60">
                          Format
                        </p>
                        <p className="mt-2 font-serif font-light text-sm text-cream/85 leading-relaxed">
                          {s.format}
                        </p>
                        {s.formatNote && (
                          <p className="mt-3 font-serif font-light text-sm text-cream/60 leading-relaxed">
                            {s.formatNote}
                          </p>
                        )}
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold/60">
                          Timeline
                        </p>
                        <p className="mt-2 font-serif font-light text-sm text-cream/85 leading-relaxed">
                          {s.timeline}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-gold/60">
                          Best for
                        </p>
                        <p className="mt-2 font-serif font-light text-sm text-cream/75 leading-relaxed">
                          {s.bestFor}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  </Reveal>
);

export const HowIWork = () => {
  const [openId, setOpenId] = useState(null);

  return (
    <section
      id="how-i-work"
      data-testid="how-i-work-section"
      className="relative bg-creammute text-ink py-28 sm:py-40"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <Reveal>
          <Eyebrow dark>How I work</Eyebrow>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="mt-8 font-display uppercase text-4xl sm:text-6xl tracking-wide text-ink">
            Three ways in.
          </h2>
        </Reveal>

        <Reveal delay={0.18}>
          <div data-testid="service-journey" className="mt-12">
            <p className="font-mono text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-ink">
              Audit <span className="text-wine mx-1">→</span> Blueprint{" "}
              <span className="text-wine mx-1">→</span> Design
            </p>
            <div className="mt-4 flex flex-col sm:flex-row sm:gap-10 gap-1 font-serif text-lg sm:text-xl text-wine/75">
              <span>“What is happening?”</span>
              <span>“What should happen?”</span>
              <span>“How do we make it happen?”</span>
            </div>
            <p className="mt-6 max-w-xl font-serif font-light text-ink/60 text-base leading-relaxed">
              A connected progression, not a package. Each service can stand
              alone. Start where your brand is.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 space-y-10">
          {SERVICES.map((s, i) => (
            <ServiceCard
              key={s.id}
              s={s}
              index={i}
              open={openId === s.id}
              onToggle={() => setOpenId(openId === s.id ? null : s.id)}
            />
          ))}
        </div>

        <Reveal delay={0.1}>
          <div data-testid="services-closing" className="border-t border-ink/15 pt-16 mt-16 text-center">
            <p className="font-serif font-light text-2xl sm:text-4xl text-ink">
              Every experience begins somewhere different.
            </p>
            <p className="mt-5 mx-auto max-w-2xl font-serif font-light text-ink/65 text-base sm:text-lg leading-relaxed">
              You might need a fresh pair of eyes, a clear creative direction or an entirely new experience.
            </p>
            <p className="mt-4 mx-auto max-w-2xl font-serif font-light text-ink/65 text-base sm:text-lg leading-relaxed">
              Each service can be commissioned independently or combined into a bespoke project, depending on your ambitions, priorities and existing creative direction.
            </p>
            <p className="mt-4 mx-auto max-w-2xl font-serif font-light text-ink/65 text-base sm:text-lg leading-relaxed">
              The scope and deliverables are tailored to each individual brief.
            </p>
            <button
              data-testid="services-cta-button"
              onClick={() => scrollToId("#contact")}
              className="mt-9 deco-cut-sm bg-ink text-cream font-mono text-xs font-semibold uppercase tracking-[0.22em] px-10 py-5 hover:bg-wine transition-colors duration-500"
            >
              Let's explore your project →
            </button>
          </div>
        </Reveal>

        <GoldRule className="mt-16 opacity-60" />
      </div>
    </section>
  );
};
