import { PERSONAL_INFO } from "../../utils/constants";
import { services } from "../../data/services";
import HorizontalScroll from "../ui/HorizontalScroll";
import Reveal from "../animations/Reveal";

const ServicePanel = ({ service }) => (
    <article className="group flex h-[68vh] max-h-[560px] w-[85vw] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[10px] bg-linear-to-b from-primary to-[#4A1F66] p-8 sm:w-[420px] lg:w-[460px] lg:p-10">
        <div>
            <div className="flex items-baseline justify-between gap-4">
                <span className="text-xs text-white/70">({service.index})</span>
                <span className="text-xs text-white/70">
                    /{PERSONAL_INFO.year}/
                </span>
            </div>

            <h3 className="mt-8 text-[2rem] leading-[1.05] text-white lg:text-[2.75rem]">
                {service.title}
            </h3>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
                {service.description}
            </p>
        </div>

        <ul className="mt-8 border-t border-white/25 pt-5">
            {service.deliverables.map((item, i) => (
                <li
                    key={item}
                    className="flex items-baseline gap-4 border-b border-white/15 py-2.5 text-sm text-white/85 last:border-b-0"
                >
                    <span className="text-xs text-white/55">{i + 1}</span>
                    {item}
                </li>
            ))}
        </ul>
    </article>
);

const Services = () => {
    return (
        <section id="services" className="scroll-mt-24 py-20 sm:py-24">
            {/* Header rail stays in the page gutter, above the moving band */}
            <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
                <Reveal>
                    <div className="flex items-baseline justify-between border-b hairline pb-5">
                        <span className="eyebrow text-tier-3">(Design services)</span>
                        <span className="eyebrow text-tier-4">/Scroll to pan/</span>
                    </div>
                </Reveal>
            </div>

            <HorizontalScroll className="items-stretch">
                {/* Oversized lead panel, the way the reference opens its band */}
                <div className="flex h-[68vh] max-h-[560px] w-[80vw] shrink-0 snap-start flex-col justify-end pr-4 sm:w-[520px] lg:w-[620px]">
                    <p className="eyebrow text-tier-3">(What I do)</p>
                    <h2 className="mt-6 text-[3.5rem] leading-[0.92] tracking-tighter text-primary sm:text-[5rem] lg:text-[7rem]">
                        Services
                        <br />@{PERSONAL_INFO.year.slice(-2)}
                    </h2>
                    <p className="mt-8 max-w-sm text-base leading-relaxed text-tier-3">
                        Research, interface and build — offered separately or as
                        one loop, from the first interview through to the
                        deployed product.
                    </p>
                </div>

                {services.map((service) => (
                    <ServicePanel key={service.id} service={service} />
                ))}

                {/* Tail card closes the run */}
                <div className="flex h-[68vh] max-h-[560px] w-[70vw] shrink-0 snap-start flex-col justify-end rounded-[10px] border hairline p-8 sm:w-[340px] lg:p-10">
                    <p className="eyebrow text-tier-3">(Next)</p>
                    <p className="mt-6 text-3xl leading-tight text-tier-1 lg:text-4xl">
                        Something else in mind?
                    </p>
                    <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm text-white transition-colors duration-300 hover:bg-primary-soft"
                    >
                        Let's talk ↗
                    </a>
                </div>
            </HorizontalScroll>
        </section>
    );
};

export default Services;
