import { principles } from "../../data/approach";
import Reveal from "../animations/Reveal";

/**
 * Full-bleed philosophy band — oversized display type followed by the
 * principle chips, echoing the reference's mid-page statement.
 */
const Statement = () => {
    return (
        <section className="grain relative overflow-hidden py-24 sm:py-32">
            <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8">
                <Reveal>
                    <p className="eyebrow text-tier-3 mb-10">(Point of view)</p>
                </Reveal>

                <Reveal delay={80}>
                    <p className="max-w-6xl text-[1.75rem] leading-[1.15] tracking-tight sm:text-5xl lg:text-[4.25rem]">
                        Design is the quiet work of removing friction — reading
                        how people <span className="text-primary">think</span>,
                        then shaping an interface so the next step is never in
                        question.
                    </p>
                </Reveal>

                <Reveal delay={160}>
                    <div className="mt-14 flex flex-wrap gap-3">
                        {principles.map((principle) => (
                            <span
                                key={principle.label}
                                className="group inline-flex items-center gap-2 rounded-full border hairline px-6 py-3 text-lg text-tier-2 transition-colors duration-500 hover:border-primary hover:text-tier-1 sm:text-2xl"
                            >
                                {principle.label}
                                <sup className="text-xs text-primary">
                                    {principle.mark}
                                </sup>
                            </span>
                        ))}
                    </div>
                </Reveal>
            </div>
        </section>
    );
};

export default Statement;
