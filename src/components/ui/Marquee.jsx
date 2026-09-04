const Track = ({ text, items, accent, ariaHidden }) => (
    <div
        className="flex shrink-0 items-center"
        aria-hidden={ariaHidden ? "true" : undefined}
    >
        {items.map((_, i) => (
            <span key={i} className="flex items-center">
                <span
                    className={`px-6 text-[2rem] leading-none sm:text-[3rem] lg:text-[4rem] ${
                        accent ? "text-primary" : "text-tier-1"
                    }`}
                >
                    {text}
                </span>
                <span className="animate-spin-slow px-6 text-2xl text-primary sm:text-3xl">
                    ✳
                </span>
            </span>
        ))}
    </div>
);

/**
 * Edge-to-edge scrolling band. The reference repeats a phrase separated by a
 * rotating asterisk; the track is duplicated so the loop is seamless.
 */
const Marquee = ({ text, repeat = 6, accent = false }) => {
    const items = Array.from({ length: repeat });

    return (
        <div className="flex w-full overflow-hidden border-y hairline py-8 select-none">
            <div className="flex animate-marquee whitespace-nowrap">
                <Track text={text} items={items} accent={accent} />
                <Track text={text} items={items} accent={accent} ariaHidden />
            </div>
        </div>
    );
};

export default Marquee;
