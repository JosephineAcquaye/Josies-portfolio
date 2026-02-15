import React, { useState } from 'react';
import { Mail, MapPin, Github, Linkedin, Twitter, Send, MessageSquare } from 'lucide-react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../../utils/constants';
import FadeIn from '../animations/FadeIn';

const Contact = () => {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState({ type: '', message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.email || !formData.message) {
            setStatus({ type: 'error', message: 'Please fill in all fields' });
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
            setStatus({ type: 'error', message: 'Please enter a valid email' });
            return;
        }

        setStatus({ type: 'success', message: "Message sent successfully! I'll get back to you soon" });
        setFormData({ name: '', email: '', message: '' });

        setTimeout(() => setStatus({ type: '', message: '' }), 5000);
    };

    const socialIcons = {
        github: Github,
        linkedin: Linkedin,
        twitter: Twitter,
    };

    return (
        <section id="contact" className="relative py-20 bg-black overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 opacity-30 rounded-full blur-3xl" style={{ backgroundColor: '#FFB20020' }} />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 opacity-30 rounded-full blur-3xl" style={{ backgroundColor: '#FFB20020' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 opacity-30 rounded-full blur-3xl" style={{ backgroundColor: '#FFB20010' }} />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <FadeIn delay={0}>
                    <div className="text-center mb-16">
                        <div
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                            style={{ backgroundColor: '#FFB20010', border: '1px solid #FFB20030' }}
                        >
                            <MessageSquare className="w-4 h-4" style={{ color: '#FFB200' }} />
                            <span className="text-sm font-medium tracking-wider uppercase" style={{ color: '#FFB200' }}>Get In Touch</span>
                        </div>
                        <h2 className="text-4xl lg:text-5xl font-normal text-white mb-4">
                            Let's Work Together
                        </h2>
                        <p className="text-lg text-white/60 max-w-2xl mx-auto">
                            Have a project in mind? Let's discuss how we can bring your ideas to life.
                        </p>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <FadeIn delay={100}>
                        <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-white/80 mb-2">
                                        Name
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:border-primary/50 transition-all duration-300"
                                        style={{ '--tw-ring-color': '#FFB20050' }}
                                        placeholder="Your name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-medium text-white/80 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:border-primary/50 transition-all duration-300"
                                        style={{ '--tw-ring-color': '#FFB20050' }}
                                        placeholder="your.email@example.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-medium text-white/80 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={5}
                                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:border-primary/50 transition-all duration-300 resize-none"
                                        style={{ '--tw-ring-color': '#FFB20050' }}
                                        placeholder="Tell me about your project...."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full px-6 py-3 font-bold rounded-xl hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group"
                                    style={{
                                        backgroundColor: '#FFB200',
                                        color: '#00214D',
                                        '--tw-shadow-color': '#FFB20030'
                                    }}
                                >
                                    <span>Send Message</span>
                                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                                </button>

                                {status.message && (
                                    <div
                                        className={`p-4 rounded-xl ${status.type === 'success'
                                            ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                                            : 'bg-red-500/10 border border-red-500/20 text-red-400'
                                        }`}
                                    >
                                        {status.message}
                                    </div>
                                )}
                            </form>
                        </div>
                    </FadeIn>

                    {/* Contact Info */}
                    <FadeIn delay={200}>
                        <div className="space-y-8">
                            <div>
                                <h3 className="text-2xl font-semibold text-white mb-4">
                                    Let's Connect
                                </h3>
                                <p className="text-white/60 leading-relaxed">
                                    I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out!
                                </p>
                            </div>

                            {/* Info Cards */}
                            <div className="space-y-4">
                                {/* Email Card */}
                                <div
                                    className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 transition-all duration-300"
                                    onMouseEnter={e => e.currentTarget.style.borderColor = '#FFB20030'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = ''}
                                >
                                    <div className="flex items-start gap-4">
                                        <div
                                            className="p-3 bg-linear-to-br from-primary/20 to-primary/20 border rounded-xl"
                                            style={{
                                                '--tw-gradient-from': '#FFB20020',
                                                '--tw-gradient-to': '#FFB20020',
                                                borderColor: '#FFB20030'
                                            }}
                                        >
                                            <Mail className="w-6 h-6" style={{ color: '#FFB200' }} />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm text-white/60 mb-1">Email</p>
                                            <a
                                                href={`mailto:${PERSONAL_INFO.email}`}
                                                className="text-white hover:text-[#A8FF8D] transition-colors font-medium"
                                            >
                                                {PERSONAL_INFO.email}
                                            </a>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none"
                                        style={{
                                            '--tw-gradient-from': '#FFB20000',
                                            '--tw-gradient-to': '#FFB20000'
                                        }}
                                    />
                                </div>

                                {/* Location Card */}
                                <div
                                    className="group relative bg-white/5 border border-white/10 rounded-2xl p-6 transition-all duration-300"
                                    onMouseEnter={e => e.currentTarget.style.borderColor = '#FFB20030'}
                                    onMouseLeave={e => e.currentTarget.style.borderColor = ''}
                                >
                                    <div className="flex items-start gap-4">
                                        <div
                                            className="p-3 bg-linear-to-br from-primary/20 to-primary/20 border rounded-xl"
                                            style={{
                                                '--tw-gradient-from': '#FFB20020',
                                                '--tw-gradient-to': '#FFB20020',
                                                borderColor: '#FFB20030'
                                            }}
                                        >
                                            <MapPin className="w-6 h-6" style={{ color: '#FFB200' }} />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm text-white/60 mb-1">Location</p>
                                            <p className="text-white font-medium">{PERSONAL_INFO.location}</p>
                                        </div>
                                    </div>
                                    <div
                                        className="absolute inset-0 bg-linear-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-primary/5 rounded-2xl transition-all duration-300 pointer-events-none"
                                        style={{
                                            '--tw-gradient-from': '#FFB20000',
                                            '--tw-gradient-to': '#FFB20000'
                                        }}
                                    />
                                </div>
                            </div>

                            {/* Social Links */}
                            <div>
                                <p className="text-sm text-white/60 mb-4">Connect with me</p>
                                <div className="flex gap-4">
                                    {Object.entries(SOCIAL_LINKS).slice(0, 3).map(([platform, url]) => {
                                        const Icon = socialIcons[platform];
                                        return Icon ? (
                                            <a
                                                key={platform}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 hover:scale-110 transition-all duration-300 group"
                                                onMouseEnter={e => e.currentTarget.style.borderColor = '#FFB20080'}
                                                onMouseLeave={e => e.currentTarget.style.borderColor = ''}
                                            >
                                                <Icon
                                                    className="w-6 h-6 text-white/60 transition-colors"
                                                    style={{ color: undefined }}
                                                    onMouseEnter={e => e.currentTarget.style.color = '#FFB200'}
                                                    onMouseLeave={e => e.currentTarget.style.color = ''}
                                                />
                                            </a>
                                        ) : null;
                                    })}
                                </div>
                            </div>
                        </div>
                    </FadeIn>
                </div>
            </div>
        </section>
    );
};

export default Contact;