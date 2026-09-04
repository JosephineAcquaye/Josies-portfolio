import { PERSONAL_INFO, SOCIAL_LINKS } from "../../utils/constants";
import Marquee from "../ui/Marquee";

const socials = [
    { label: "LinkedIn", href: SOCIAL_LINKS.linkedin },
    { label: "Behance", href: SOCIAL_LINKS.behance },
    { label: "Email", href: SOCIAL_LINKS.email }
];

const Footer = () => {
    return (
        <footer className="relative border-t hairline">
            <Marquee text="Let's connect" repeat={5} />

            <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8">
                <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1fr]">
                    {/* Location block */}
                    <div>
                        <p className="eyebrow text-tier-3 mb-4">(Based in)</p>
                        <p className="text-lg leading-snug text-tier-1 uppercase">
                            {PERSONAL_INFO.address}
                            <br />
                            Ghana
                        </p>
                        <p className="mt-6 text-sm text-tier-3 uppercase">
                            Working globally
                            <span className="ml-3 inline-block h-2 w-2 animate-float-dot rounded-full bg-primary align-middle" />
                        </p>
                    </div>

                    {/* Elsewhere */}
                    <div>
                        <p className="eyebrow text-tier-3 mb-4">(Elsewhere)</p>
                        <ul className="space-y-2">
                            {socials.map((social) => (
                                <li key={social.label}>
                                    <a
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-2 text-base text-tier-2 transition-colors duration-300 hover:text-primary"
                                    >
                                        {social.label}
                                        <span className="text-xs opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                            ↗
                                        </span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Direct */}
                    <div>
                        <p className="eyebrow text-tier-3 mb-4">(Direct)</p>
                        <a
                            href={SOCIAL_LINKS.email}
                            className="block text-base break-words text-tier-1 transition-colors duration-300 hover:text-primary"
                        >
                            {PERSONAL_INFO.email}
                        </a>
                        <a
                            href={`tel:${PERSONAL_INFO.phone}`}
                            className="mt-2 block text-base text-tier-2 transition-colors duration-300 hover:text-primary"
                        >
                            {PERSONAL_INFO.phone}
                        </a>
                        <a
                            href={PERSONAL_INFO.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-block rounded-full border hairline px-5 py-2.5 text-sm text-tier-2 transition-colors duration-300 hover:border-primary hover:text-primary"
                        >
                            Download CV
                        </a>
                    </div>
                </div>

                <div className="mt-16 flex flex-col gap-3 border-t hairline pt-6 text-xs text-tier-4 uppercase sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        ©{PERSONAL_INFO.year} {PERSONAL_INFO.name}. All rights
                        reserved.
                    </p>
                    <p>Designed and built from scratch — no template.</p>
                    <p className="text-primary">/{PERSONAL_INFO.year}/</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
