/**
 * Shared section shell: consistent vertical rhythm and gutter for every block.
 */
const Section = ({ id, children, className = "", bleed = false }) => (
    <section
        id={id}
        className={`relative scroll-mt-24 py-24 sm:py-32 lg:py-40 ${className}`}
    >
        <div className={bleed ? "" : "mx-auto w-full max-w-7xl px-5 sm:px-8"}>
            {children}
        </div>
    </section>
);

export default Section;
