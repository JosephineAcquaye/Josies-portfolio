import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

/**
 * Scroll-driven horizontal band, matching the reference site's mechanic:
 * a tall spacer section holds a sticky, viewport-height pane; the wide track
 * inside it is translated on X in step with vertical scroll progress.
 *
 * Falls back to a native swipe-scrolling row on touch/small screens and
 * whenever the visitor prefers reduced motion, so nothing is pinned there.
 */
const HorizontalScroll = ({ children, className = "" }) => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const frameRef = useRef(0);

    const [distance, setDistance] = useState(0);
    const [pinned, setPinned] = useState(false);

    // Decide between the pinned mechanic and the plain swipe row.
    useEffect(() => {
        const wide = window.matchMedia("(min-width: 768px)");
        const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

        const sync = () => setPinned(wide.matches && !calm.matches);

        sync();
        wide.addEventListener("change", sync);
        calm.addEventListener("change", sync);
        // Resize is a belt-and-braces re-check: some embedded browsers do not
        // deliver matchMedia change events when the viewport is resized.
        window.addEventListener("resize", sync);
        return () => {
            wide.removeEventListener("change", sync);
            calm.removeEventListener("change", sync);
            window.removeEventListener("resize", sync);
        };
    }, []);

    // How far the track has to travel before its right edge reaches the viewport.
    const measure = useCallback(() => {
        const track = trackRef.current;
        if (!track) return;
        setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    }, []);

    useLayoutEffect(() => {
        // `distance` is only read by the pinned branch, so there is nothing to
        // reset when the fallback is showing.
        if (!pinned) return;

        measure();

        const observer = new ResizeObserver(measure);
        if (trackRef.current) observer.observe(trackRef.current);
        window.addEventListener("resize", measure);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [pinned, measure, children]);

    // Map vertical scroll progress through the section onto the track's X offset.
    useEffect(() => {
        const track = trackRef.current;
        if (!pinned || !track) return;

        if (distance === 0) {
            track.style.transform = "";
            return;
        }

        const update = () => {
            frameRef.current = 0;
            const section = sectionRef.current;
            if (!section) return;

            const range = section.offsetHeight - window.innerHeight;
            if (range <= 0) return;

            const travelled = -section.getBoundingClientRect().top;
            const progress = Math.min(Math.max(travelled / range, 0), 1);
            track.style.transform = `translate3d(${-progress * distance}px, 0, 0)`;
        };

        const onScroll = () => {
            if (frameRef.current) return;
            frameRef.current = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);

        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, [pinned, distance]);

    // Swipe fallback — no pinning, no transform.
    if (!pinned) {
        return (
            <div
                className={`hide-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4
                    scroll-px-5 sm:px-8 sm:scroll-px-8 ${className}`}
            >
                {children}
            </div>
        );
    }

    return (
        <div
            ref={sectionRef}
            style={{ height: `calc(100vh + ${distance}px)` }}
            className="relative"
        >
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <div
                    ref={trackRef}
                    className={`flex gap-6 px-5 will-change-transform sm:px-8 ${className}`}
                >
                    {children}
                </div>
            </div>
        </div>
    );
};

export default HorizontalScroll;
