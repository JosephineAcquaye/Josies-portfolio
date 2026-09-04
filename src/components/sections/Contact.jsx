import { ArrowUpRight } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS } from "../../utils/constants";
import Reveal from "../animations/Reveal";
import RotatingBadge from "../ui/RotatingBadge";
import Section from "../ui/Section";

const channels = [
    { label: "Email", value: PERSONAL_INFO.email, href: SOCIAL_LINKS.email },
    { label: "Phone", value: PERSONAL_INFO.phone, href: `tel:${PERSONAL_INFO.phone}` },
    { label: "LinkedIn", value: "Josephine Naa Adorkor Acquaye", href: SOCIAL_LINKS.linkedin },
    { label: "Behance", value: "behance.net/josephiacquaye", href: SOCIAL_LINKS.behance }
];

const Contact = () => {
    return (
        <Section id="contact" className="grain overflow-hidden">
            <Reveal>
                <div className="flex items-baseline justify-between border-b hairline pb-5">
                    <span className="eyebrow text-tier-3">(Contact)</span>
                    <span className="eyebrow text-primary">
                        /Open to work {PERSONAL_INFO.year}/
                    </span>
                </div>
            </Reveal>

            <div className="mt-14 grid gap-14 lg:grid-cols-[1.25fr_1fr] lg:items-start">
                <div>
                    <Reveal delay={80}>
                        <h2 className="max-w-3xl text-[2.25rem] leading-[1.05] sm:text-5xl lg:text-[4rem]">
                            Have something you want{" "}
                            <span className="text-primary">built properly</span>?
                            Let's talk it through.
                        </h2>
                    </Reveal>

                    <Reveal delay={140}>
                        <p className="mt-8 max-w-xl text-base leading-relaxed text-tier-3">
                            Available for product design and front-end roles,
                            and for freelance work. Based in{" "}
                            {PERSONAL_INFO.location} — open to remote teams and
                            to relocation.
                        </p>
                    </Reveal>

                    <Reveal delay={200}>
                        <div className="mt-10 flex flex-wrap items-center gap-4">
                            <a
                                href={SOCIAL_LINKS.email}
                                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm text-white transition-colors duration-300 hover:bg-primary-soft"
                            >
                                Start a conversation
                                <ArrowUpRight className="h-4 w-4" />
                            </a>

                            <a
                                href={PERSONAL_INFO.resume}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full border hairline px-7 py-3.5 text-sm text-tier-2 transition-colors duration-300 hover:border-primary hover:text-primary"
                            >
                                Download CV
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        </div>
                    </Reveal>
                </div>

                {/* Channel index */}
                <div>
                    {channels.map((channel, i) => (
                        <Reveal key={channel.label} delay={i * 70}>
                            <a
                                href={channel.href}
                                target={
                                    channel.href.startsWith("http")
                                        ? "_blank"
                                        : undefined
                                }
                                rel={
                                    channel.href.startsWith("http")
                                        ? "noopener noreferrer"
                                        : undefined
                                }
                                className="group flex items-start justify-between gap-6 border-b hairline py-5 transition-colors duration-500 first:border-t hover:border-primary"
                            >
                                <div>
                                    <span className="eyebrow text-tier-3">
                                        ({String(i + 1).padStart(2, "0")})
                                    </span>
                                    <p className="mt-2 text-base break-all text-tier-1 transition-colors duration-500 group-hover:text-primary">
                                        {channel.value}
                                    </p>
                                </div>
                                <span className="shrink-0 pt-1 text-xs text-tier-4">
                                    {channel.label}
                                </span>
                            </a>
                        </Reveal>
                    ))}

                    <Reveal delay={300}>
                        <div className="mt-10 flex justify-start lg:justify-end">
                            <RotatingBadge
                                label="AVAILABLE FOR WORK • SAY HELLO • "
                                size={132}
                                onClick={() => {
                                    window.location.href = SOCIAL_LINKS.email;
                                }}
                            />
                        </div>
                    </Reveal>
                </div>
            </div>
        </Section>
    );
};

export default Contact;
