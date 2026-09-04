import { ArrowDown } from "lucide-react";
import { PERSONAL_INFO } from "../../utils/constants";
import { featuredSkills } from "../../data/stack";
import { scrollToSection } from "../../hooks/useScrollSpy";
import Reveal from "../animations/Reveal";
import RotatingBadge from "../ui/RotatingBadge";

const Hero = () => {
    return (
        <section className="grain relative flex min-h-screen flex-col justify-end overflow-hidden pt-32 pb-12">
            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
                {/* Eyebrow */}
                <Reveal>
                    <div className="flex items-baseline justify-between border-b hairline pb-5">
                        <span className="eyebrow text-tier-3">(About me)</span>
                        <span className="eyebrow text-primary">
                            /{PERSONAL_INFO.year}/
                        </span>
                    </div>
                </Reveal>

                {/* Statement */}
                <Reveal delay={100}>
                    <h1 className="mt-10 max-w-5xl text-[2.5rem] leading-[1.02] sm:text-6xl lg:text-[5.25rem]">
                        I design the screens
                        <br className="hidden sm:block" />{" "}
                        people <em className="text-primary not-italic">actually</em>{" "}
                        understand.
                    </h1>
                </Reveal>

                <div className="mt-14 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
                    {/* Intro copy */}
                    <div>
                        <Reveal delay={180}>
                            <p className="max-w-2xl text-lg leading-relaxed text-tier-2 sm:text-xl">
                                {PERSONAL_INFO.intro}
                            </p>
                        </Reveal>

                        <Reveal delay={240}>
                            <p className="mt-5 max-w-2xl text-base leading-relaxed text-tier-3">
                                {PERSONAL_INFO.summary}
                            </p>
                        </Reveal>

                        <Reveal delay={300}>
                            <div className="mt-8 flex flex-wrap gap-2">
                                {featuredSkills.map((skill) => (
                                    <span
                                        key={skill}
                                        className="rounded-full border hairline px-4 py-1.5 text-xs text-tier-2"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    {/* Portrait + CTA */}
                    <Reveal delay={260} variant="right">
                        <div className="flex items-end justify-start gap-6 lg:justify-end">
                            <div className="relative aspect-[4/5] w-40 shrink-0 overflow-hidden rounded-[10px] border hairline sm:w-52">
                                <img
                                    src="/dev-portrait.png"
                                    alt={PERSONAL_INFO.name}
                                    className="h-full w-full object-cover grayscale transition-all duration-700 hover:grayscale-0"
                                />
                            </div>

                            <RotatingBadge
                                onClick={() => scrollToSection("contact")}
                            />
                        </div>
                    </Reveal>
                </div>

                {/* Scroll cue */}
                <Reveal delay={360}>
                    <button
                        onClick={() => scrollToSection("work")}
                        className="group mt-16 flex items-center gap-3 border-t hairline pt-6 text-xs text-tier-3 uppercase transition-colors duration-300 hover:text-tier-1"
                    >
                        <ArrowDown className="h-4 w-4 transition-transform duration-500 group-hover:translate-y-1" />
                        Scroll down
                    </button>
                </Reveal>
            </div>
        </section>
    );
};

export default Hero;
