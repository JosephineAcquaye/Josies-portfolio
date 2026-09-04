import { certifications, education } from "../../data/education";
import Reveal from "../animations/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const Education = () => {
    return (
        <Section id="education">
            <SectionHeading
                eyebrow="Education"
                note="Where the thinking comes from"
                title={
                    <>
                        Psychology first,
                        <br />
                        interfaces second.
                    </>
                }
            />

            <div className="mt-16 grid gap-16 border-t hairline pt-12 lg:grid-cols-[1.3fr_1fr]">
                {/* Degree */}
                <div>
                    {education.map((entry) => (
                        <Reveal key={entry.id}>
                            <article className="border-b hairline pb-10">
                                <div className="flex items-baseline justify-between gap-4">
                                    <span className="eyebrow text-tier-3">({entry.index})</span>
                                    <span className="text-sm text-tier-2">
                                        {entry.period}
                                    </span>
                                </div>

                                <h3 className="mt-5 text-2xl leading-tight sm:text-3xl">
                                    {entry.qualification}
                                </h3>
                                <p className="mt-2 text-sm text-tier-3">
                                    {entry.detail}
                                </p>
                                <p className="mt-4 text-base text-tier-2">
                                    {entry.school}
                                    <span className="text-tier-4">
                                        {" "}
                                        — {entry.location}
                                    </span>
                                </p>

                                <ul className="mt-6 space-y-3">
                                    {entry.notes.map((note, i) => (
                                        <li
                                            key={i}
                                            className="flex gap-4 text-sm leading-relaxed text-tier-3"
                                        >
                                            <span className="shrink-0 text-tier-4">
                                                {String(i + 1).padStart(2, "0")}
                                            </span>
                                            <span>{note}</span>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        </Reveal>
                    ))}
                </div>

                {/* Certifications */}
                <div>
                    <Reveal>
                        <p className="eyebrow text-tier-3 border-b hairline pb-5">
                            (Certifications & awards)
                        </p>
                    </Reveal>

                    {certifications.map((cert, i) => (
                        <Reveal key={cert.id} delay={i * 70}>
                            <div className="group border-b hairline py-6 transition-colors duration-500 hover:border-primary">
                                <div className="flex items-baseline justify-between gap-4">
                                    <h4 className="text-base leading-snug text-tier-1 transition-colors duration-500 group-hover:text-primary">
                                        {cert.title}
                                    </h4>
                                    <span className="shrink-0 text-xs text-tier-4">
                                        {cert.year}
                                    </span>
                                </div>
                                <p className="mt-2 text-sm text-tier-3">
                                    {cert.issuer}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default Education;
