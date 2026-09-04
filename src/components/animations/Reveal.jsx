import { useEffect, useRef, useState } from "react";

/**
 * Scroll-triggered reveal. Content rises and fades in once, the way the
 * reference site introduces each block as it enters the viewport.
 */
const Reveal = ({
    children,
    delay = 0,
    duration = 800,
    variant = "up",
    className = ""
}) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(element);
                }
            },
            { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
        );

        observer.observe(element);
        return () => observer.unobserve(element);
    }, []);

    const hidden = {
        up: "opacity-0 translate-y-8",
        fade: "opacity-0",
        left: "opacity-0 -translate-x-8",
        right: "opacity-0 translate-x-8"
    }[variant];

    return (
        <div
            ref={ref}
            className={`transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isVisible ? "opacity-100 translate-x-0 translate-y-0" : hidden
            } ${className}`}
            style={{
                transitionDuration: `${duration}ms`,
                transitionDelay: `${delay}ms`
            }}
        >
            {children}
        </div>
    );
};

export default Reveal;
