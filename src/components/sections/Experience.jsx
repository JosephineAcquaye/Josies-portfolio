import { experience } from "../../data/experience";
import Reveal from "../animations/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const Experience = () => {
    return (
        <Section id="experience">
            <SectionHeading
                eyebrow="Experience"
                note="2022 — present"
                title={
                    <>
                        Research, design,
                        <br />
                        build — in the same seat.
                    </>
                }
            />

            <div className="mt-16 border-t hairline">
                {experience.map((role) => (
                    <Reveal key={role.id}>
                        <article className="group border-b hairline py-10 transition-colors duration-500 hover:border-primary">
                            <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
                                {/* Index + period */}
                                <div className="flex shrink-0 items-baseline gap-4 lg:w-56 lg:flex-col lg:gap-3">
                                    <span className="eyebrow text-tier-3">({role.index})</span>
                                    <span className="text-sm text-tier-2">
                                        {role.period}
                                    </span>
                                    {role.current && (
                                        <span className="inline-flex items-center gap-2 text-xs text-primary">
                                            <span className="inline-block h-1.5 w-1.5 animate-float-dot rounded-full bg-primary" />
                                            Current
                                        </span>
                                    )}
                                </div>

                                {/* Body */}
                                <div className="flex-1">
                                    <h3 className="text-2xl leading-tight transition-colors duration-500 group-hover:text-primary sm:text-3xl">
                                        {role.role}
                                    </h3>
                                    <p className="mt-2 text-sm text-tier-2">
                                        {role.company}
                                        <span className="text-tier-4">
                                            {" "}
                                            — {role.location}
                                        </span>
                                    </p>

                                    <p className="mt-5 max-w-2xl text-base leading-relaxed text-tier-2">
                                        {role.summary}
                                    </p>

                                    <ul className="mt-6 space-y-3">
                                        {role.points.map((point, i) => (
                                            <li
                                                key={i}
                                                className="flex max-w-3xl gap-4 text-sm leading-relaxed text-tier-3"
                                            >
                                                <span className="shrink-0 text-tier-4">
                                                    {String(i + 1).padStart(2, "0")}
                                                </span>
                                                <span>{point}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </article>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
};

export default Experience;
