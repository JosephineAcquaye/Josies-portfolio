import { useState } from "react";
import { Plus } from "lucide-react";
import { approach } from "../../data/approach";
import Reveal from "../animations/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const Approach = () => {
    const [openId, setOpenId] = useState(approach[0].id);

    return (
        <Section id="approach">
            <SectionHeading
                eyebrow="How I work"
                note="Straight answers"
                title={
                    <>
                        The questions
                        <br />
                        I usually get asked.
                    </>
                }
            />

            <div className="mt-16 border-t hairline">
                {approach.map((item) => {
                    const isOpen = openId === item.id;

                    return (
                        <Reveal key={item.id}>
                            <div className="border-b hairline">
                                <button
                                    onClick={() =>
                                        setOpenId(isOpen ? null : item.id)
                                    }
                                    aria-expanded={isOpen}
                                    className="group flex w-full items-start gap-6 py-7 text-left"
                                >
                                    <span className="eyebrow text-tier-3 shrink-0 pt-2 lg:w-16">
                                        ({item.index})
                                    </span>

                                    <h3
                                        className={`flex-1 text-xl leading-snug transition-colors duration-300 sm:text-2xl ${
                                            isOpen
                                                ? "text-primary"
                                                : "text-tier-1 group-hover:text-primary"
                                        }`}
                                    >
                                        {item.question}
                                    </h3>

                                    <Plus
                                        className={`mt-1 h-5 w-5 shrink-0 transition-all duration-500 ${
                                            isOpen
                                                ? "rotate-45 text-primary"
                                                : "text-tier-3"
                                        }`}
                                    />
                                </button>

                                <div
                                    className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                                        isOpen
                                            ? "grid-rows-[1fr] opacity-100"
                                            : "grid-rows-[0fr] opacity-0"
                                    }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="max-w-3xl pb-8 text-base leading-relaxed text-tier-3 lg:pl-22">
                                            {item.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Reveal>
                    );
                })}
            </div>
        </Section>
    );
};

export default Approach;
