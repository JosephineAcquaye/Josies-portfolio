import { useState } from 'react';
import { ChevronDown, Star } from 'lucide-react';
import { SiReact, SiNextdotjs, SiTailwindcss, SiNodedotjs, SiMongodb } from 'react-icons/si';
import { PERSONAL_INFO, ABOUT_STATS } from '../../utils/constants';
import { scrollToSection } from '../../hooks/useScrollSpy';
import FadeIn from '../animations/FadeIn';
import RadialGradientBackground from '../backgrounds/RadialGradientBackground';

const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden bg-black">
                {<RadialGradientBackground variant="hero" />}
                {/* Content Container*/}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/*Left Column - Content */}
                        <div className="text-left">
                            <FadeIn delay={0}>
                              <div
                                className="inline-flex items-center gap-2.5 px-[18px] py-[11px] mb-8 bg-linear-to-r from-primary/10 via-primary/15 to-primary/20 border rounded-full"
                                style={{
                                    '--tw-gradient-from': '#FFB20010',
                                    '--tw-gradient-via': '#FFB20015',
                                    '--tw-gradient-to': '#FFB20020',
                                    borderColor: '#FFB20020'
                                }}
                              >
                                <Star className="w-4 h-4 text-white fill-white" />
                                <span className="text-xs md:text-sm text-white tracking-[1.2px]">
                                    {PERSONAL_INFO.title} | Based in {PERSONAL_INFO.location}
                                </span>
                              </div>
                            </FadeIn>

                        <FadeIn delay={100}>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-normal text-white mb-6 leading-tight">
                                Full-Stack Developer Portfolio
                            </h1>
                            </FadeIn>

                        <FadeIn delay={200}>
                            <p className="text-lg text-white/70 max-w-[550px] mb-8">
                           User-focused and detail-oriented Full-Stack Developer and UI/UX designer with a robust foundation in business psychology and organizational behavior.
                            </p>
                            </FadeIn>

                            <FadeIn delay={300}>
                            <button 
                                onClick={() => scrollToSection('contact')}
                                className="inline-flex items-center gap-0 mb-12 group"
                                >
                                    <div
                                        className="relative z-10 rounded-[17px] px-[26px] py-[13px] text-base font-bold border"
                                        style={{ backgroundColor: '#FFB200', color: '#00214D', borderColor: '#FFB200' }}
                                    >
                                        Get in Touch
                                    </div>
                                    </button>
                            </FadeIn>

                            <FadeIn delay={400}>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-full">
                                    {ABOUT_STATS.map((stat, index) => (
                                        <div key={index} className="text-left border-r border-white/50 pr-10 last:border-r-0">
                                            <div className="text-2xl font-normal mb-[8px] font-mono" style={{ color: '#FFB200' }}>
                                                {stat.value}
                                            </div>
                                            <p className="text-sm text-white leading-snug">
                                                {stat.label}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </FadeIn>
                        </div>

                    {/*Right Column - Developer Image */}
                    <FadeIn delay={200}>
                      <div className="relative">
                        <div className="relative overflow-hidden rounded-2xl aspect-4/5 max-w-[500px] ml-auto group">
                            <div className="absolute inset-0 rounded-2xl overflow-hidden">
                                <div
                                    className="absolute inset-[-2px] bg-linear-to-r from-primary/20 via-primary/10 to-primary animate-spin-slow rounded-2xl"
                                    style={{
                                        '--tw-gradient-from': '#FFB20020',
                                        '--tw-gradient-via': '#FFB20010',
                                        '--tw-gradient-to': '#FFB200'
                                    }}
                                >

                                </div>
                            </div>

                    {/*Image Container */}
                    <div className="relative rounded-2xl overflow-hidden m-[1px] h-[calc(100%-2px)]">
                        <img 
                          src="/dev-portrait.png"
                          alt="Developer art"
                          className="w-full h-full object-cover"
                        />
                        </div>

                    {/* Technology Logos */}
                    <div className="absolute bottom-6 left-6 z-10">
                        <FadeIn delay={500}>
                            <div className="flex items-center gap-4 bg-black/40 backdrop-blur-sm border border-white/10 rounded-full px-6 py-3">
                                <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transition-transform duration-300">
                                    <SiReact className="w-full h-full" style={{ color: '#FFB200' }}/>
                                    </div>

                                    <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transform duration-300">
                                        <SiNextdotjs className="w-full h-full" style={{ color: '#FFB200' }}/>
                                    </div>

                                    <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transform duration-300">
                                        <SiNodedotjs className="w-full h-full" style={{ color: '#FFB200' }}/>
                                    </div>

                                    <div className="w-6 h-6 flex items-center justify-center hover:scale-110 transform duration-300">
                                        <SiTailwindcss className="w-full h-full" style={{ color: '#FFB200' }}/>
                                    </div>
                            </div>
                            </FadeIn>
                        </div>
                    </div>
                 </div>
            </FadeIn>
        </div>
            </div>
              {/*Scroll Indicator*/}  
              <button
                    onClick={() => scrollToSection('about')}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
              >
                    <ChevronDown className="w-8 h-8" style={{ color: '#FFB200' }} />
              </button>
             </section>
    )
}

export default Hero