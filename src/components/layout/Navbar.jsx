import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "../../utils/constants";
import { scrollToSection, useScrollSpy } from "../../hooks/useScrollSpy";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const activeSection = useScrollSpy(NAV_LINKS.map((link) => link.id));

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    const handleNavClick = (sectionId) => {
        setIsMenuOpen(false);
        scrollToSection(sectionId);
    };

    return (
        <header
            className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
                isScrolled
                    ? "border-b hairline bg-ink/80 backdrop-blur-xl"
                    : "border-b border-transparent bg-transparent"
            }`}
        >
            <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-6 px-5 py-5 sm:px-8">
                {/* Wordmark */}
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    className="group flex items-baseline gap-2 text-left"
                    aria-label="Back to top"
                >
                    <span className="text-xl leading-none font-medium tracking-tight text-tier-1">
                        {PERSONAL_INFO.firstName}
                    </span>
                    <sup className="text-[0.6rem] text-primary transition-transform duration-500 group-hover:-translate-y-0.5">
                        ®
                    </sup>
                    <span className="hidden text-xs text-tier-3 sm:inline">
                        {PERSONAL_INFO.title}
                    </span>
                </button>

                {/* Desktop nav */}
                <nav className="hidden items-center gap-1 md:flex">
                    {NAV_LINKS.map((link, i) => (
                        <span key={link.id} className="flex items-center">
                            <button
                                onClick={() => handleNavClick(link.id)}
                                className={`px-3 py-1 text-sm transition-colors duration-300 ${
                                    activeSection === link.id
                                        ? "text-primary"
                                        : "text-tier-2 hover:text-tier-1"
                                }`}
                            >
                                {link.label}
                            </button>
                            {i === 1 && (
                                <span className="text-xs text-primary">*</span>
                            )}
                            {i === NAV_LINKS.length - 2 && (
                                <span className="px-1 text-xs text-tier-4">//</span>
                            )}
                        </span>
                    ))}
                </nav>

                {/* Desktop CTA */}
                <button
                    onClick={() => handleNavClick("contact")}
                    className="hidden rounded-full bg-primary px-6 py-2.5 text-sm text-white transition-colors duration-300 hover:bg-primary-soft md:block"
                >
                    Let's talk
                </button>

                {/* Mobile trigger */}
                <button
                    onClick={() => setIsMenuOpen((open) => !open)}
                    className="p-1 text-tier-1 md:hidden"
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isMenuOpen}
                >
                    {isMenuOpen ? (
                        <X className="h-6 w-6" />
                    ) : (
                        <Menu className="h-6 w-6" />
                    )}
                </button>
            </div>

            {/* Mobile panel */}
            <div
                className={`overflow-hidden border-t hairline bg-ink transition-all duration-500 md:hidden ${
                    isMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
                }`}
            >
                <div className="px-5 py-6">
                    {NAV_LINKS.map((link, i) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link.id)}
                            className="flex w-full items-baseline gap-4 border-b hairline py-4 text-left last:border-b-0"
                        >
                            <span className="eyebrow text-tier-4">
                                (0{i + 1})
                            </span>
                            <span
                                className={`text-2xl ${
                                    activeSection === link.id
                                        ? "text-primary"
                                        : "text-tier-1"
                                }`}
                            >
                                {link.label}
                            </span>
                        </button>
                    ))}

                    <button
                        onClick={() => handleNavClick("contact")}
                        className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-sm text-white"
                    >
                        Let's talk
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
