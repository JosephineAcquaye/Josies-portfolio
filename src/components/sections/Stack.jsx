import { stack } from "../../data/stack";
import Reveal from "../animations/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const Stack = () => {
    return (
        <Section id="stack">
            <SectionHeading
                eyebrow="Stack"
                note="Tools & training"
                title={
                    <>
                        What I work with,
                        <br />
                        end to end.
                    </>
                }
                lead="An end-to-end process spanning product design for web and mobile — research through interface, with the front-end skills to ship what I draw."
            />

            <div className="mt-16 grid gap-x-12 border-t hairline sm:grid-cols-2 lg:grid-cols-3">
                {stack.map((group, i) => (
                    <Reveal key={group.id} delay={(i % 3) * 80}>
                        <div className="h-full border-b hairline py-8">
                            <div className="flex items-baseline justify-between gap-4">
                                <h3 className="text-xl text-tier-1">
                                    {group.category}
                                </h3>
                                <span className="eyebrow text-tier-3">
                                    ({String(group.items.length).padStart(2, "0")})
                                </span>
                            </div>

                            <ul className="mt-6 space-y-2.5">
                                {group.items.map((item, index) => (
                                    <li
                                        key={item}
                                        className="group flex items-baseline gap-4 text-sm text-tier-3 transition-colors duration-300 hover:text-tier-1"
                                    >
                                        <span className="text-xs text-tier-4 transition-colors duration-300 group-hover:text-primary">
                                            {index + 1}
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
};

export default Stack;
