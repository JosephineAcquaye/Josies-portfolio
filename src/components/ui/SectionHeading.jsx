import Reveal from "../animations/Reveal";

/**
 * Section header in the reference's voice: a parenthetical eyebrow on the left,
 * an optional slashed note on the right, then oversized display type.
 */
const SectionHeading = ({ eyebrow, note, title, lead, align = "left" }) => {
    return (
        <div className={align === "center" ? "text-center" : ""}>
            <Reveal>
                <div
                    className={`flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b hairline pb-5 ${
                        align === "center" ? "justify-center" : "justify-between"
                    }`}
                >
                    <span className="eyebrow text-tier-3">({eyebrow})</span>
                    {note && (
                        <span className="eyebrow text-tier-4">/{note}/</span>
                    )}
                </div>
            </Reveal>

            <Reveal delay={80}>
                <h2 className="mt-10 max-w-4xl text-[2.25rem] leading-[1.05] sm:text-5xl lg:text-[3.75rem]">
                    {title}
                </h2>
            </Reveal>

            {lead && (
                <Reveal delay={140}>
                    <p
                        className={`mt-6 max-w-2xl text-base leading-relaxed text-tier-3 sm:text-lg ${
                            align === "center" ? "mx-auto" : ""
                        }`}
                    >
                        {lead}
                    </p>
                </Reveal>
            )}
        </div>
    );
};

export default SectionHeading;
