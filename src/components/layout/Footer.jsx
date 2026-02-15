import React from "react";
import { Github, Linkedin, Twitter, Mail, MapPin, Heart } from "lucide-react";
import { PERSONAL_INFO, SOCIAL_LINKS, NAV_LINKS } from "../../utils/constants";
import { scrollToSection } from "../../hooks/useScrollSpy";
import FadeIn from "../animations/FadeIn";

const Footer = () => {

    const socialIcons = {
        github: Github,
        linkedin: Linkedin,
        twitter: Twitter,
    };

    return (
        <footer className="relative bg-black overflow-hidden border-t border-white/10">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 opacity-30 rounded-full blur-3xl" style={{ backgroundColor: '#FFB20010' }} />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 opacity-30 rounded-full blur-3xl" style={{ backgroundColor: '#FFB20010' }} />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
                    <FadeIn delay={0}>
                        <div>
                            <h3
                                className="text-3xl font-bold bg-linear-to-r from-primary/80 via-primary to-primary/80 bg-clip-text text-transparent mb-4"
                                style={{ '--tw-gradient-from': '#FFB200CC', '--tw-gradient-via': '#FFB200', '--tw-gradient-to': '#FFB200CC' }}
                            >
                                {PERSONAL_INFO.name.split(' ')[0]}
                            </h3>
                            <p className="text-white/60 text-sm mb-6 leading-relaxed">
                                {PERSONAL_INFO.tagline}
                            </p>

                            <div className="space-y-3">
                                <a
                                    href={`mailto:${PERSONAL_INFO.email}`}
                                    className="group flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all duration-300"
                                    onMouseEnter={e => e.currentTarget.style.borderColor = '#FFB20030'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = ''}
                                >
                                    <div className="p-2 rounded-lg" style={{ backgroundColor: '#FFB20010' }}>
                                        <Mail className="w-4 h-4" style={{ color: '#FFB200' }} />
                                    </div>
                                    <span className="text-white/70 text-sm group-hover:text-white transition-colors">{PERSONAL_INFO.email}</span>
                                </a>

                                <div className="flex items-center gap-3 p-3 bg-white/5 border border-white/10 rounded-xl">
                                    <div className="p-2 bg-white/5 border border-white/10 rounded-lg">
                                        <MapPin className="w-4 h-4" style={{ color: '#FFB200' }} />
                                    </div>
                                    <span className="text-white/70 text-sm">{PERSONAL_INFO.location}</span>
                                </div>
                            </div>
                        </div>
                    </FadeIn>

                    {/* Nav Links */}
                    <FadeIn delay={100}>
                        <div>
                            <h4 className="text-lg font-semibold text-white mb-6">
                                Quick Links
                            </h4>
                            <ul className="space-y-3">
                                {NAV_LINKS.map((link) => (
                                    <li key={link.id}>
                                        <button
                                            onClick={() => scrollToSection(link.id)}
                                            className="group flex items-center gap-2 text-white/60 transition-all duration-300"
                                            onMouseEnter={e => e.currentTarget.style.color = '#FFB200'}
                                            onMouseLeave={e => e.currentTarget.style.color = ''}
                                        >
                                            <div
                                                className="w-1.5 h-1.5 rounded-full bg-white/30 group-hover:w-2 transition-all duration-300"
                                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#FFB200'}
                                                onMouseLeave={e => e.currentTarget.style.backgroundColor = ''}
                                            />
                                            <span className="text-sm">{link.label}</span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </FadeIn>

                    {/* Social Links */}
                    <FadeIn delay={200}>
                        <div>
                            <h4 className="font-semibold text-white mb-6 text-lg">
                                Connect With Me
                            </h4>
                            <p className="text-white/60 text-sm mb-6 leading-relaxed">
                                Let's connect and create something amazing.
                            </p>
                            <div className="flex flex-wrap gap-3">
                                {Object.entries(SOCIAL_LINKS).map(([platform, url]) => {
                                    const Icon = socialIcons[platform];
                                    return Icon ? (
                                        <a
                                            key={platform}
                                            href={url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative p-4 bg-white/5 border border-white/10 hover:bg-white/10 rounded-xl hover:scale-110 transition-all duration-300"
                                            onMouseEnter={e => e.currentTarget.style.borderColor = '#FFB20080'}
                                            onMouseLeave={e => e.currentTarget.style.borderColor = ''}
                                            aria-label={`Connect on ${platform}`}
                                        >
                                            <Icon
                                                className="w-5 h-5 text-white/60 transition-colors duration-300"
                                                onMouseEnter={e => e.currentTarget.style.color = '#FFB200'}
                                                onMouseLeave={e => e.currentTarget.style.color = ''}
                                            />
                                            <div
                                                className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/10 group-hover:to-primary/5 rounded-xl transition-all duration-300 pointer-events-none"
                                                style={{ '--tw-gradient-from': '#FFB20000', '--tw-gradient-to': '#FFB20005' }}
                                            />
                                        </a>
                                    ) : null;
                                })}
                            </div>
                        </div>
                    </FadeIn>
                </div>

                {/* Bottom Bar */}
                <FadeIn delay={300}>
                    <div className="pt-8 border-t border-white/10">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                            <p className=" text-white/50 text-sm">
                                © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
                            </p>
                            <p className="text-sm text-white/50 flex items-center gap-2">
                                Built with <Heart className="w-4 h-4 animate-pulse" style={{ color: '#FFB200', fill: '#FFB200' }} /> using React & Tailwind CSS.
                            </p>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </footer>
    );
};

export default Footer;