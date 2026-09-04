import { ArrowUpRight } from "lucide-react";

/**
 * Circular rotating call-to-action, lifted from the reference's
 * "START THE PROJECT" disc. Text rides an SVG path; the arrow stays still.
 */
const RotatingBadge = ({
    label = "START THE PROJECT • LET'S TALK • ",
    onClick,
    size = 148
}) => {
    return (
        <button
            onClick={onClick}
            aria-label={label.replace(/[•]/g, "").trim()}
            className="group relative shrink-0 cursor-pointer"
            style={{ width: size, height: size }}
        >
            <span className="absolute inset-0 rounded-full border hairline transition-colors duration-500 group-hover:border-primary" />

            <svg
                viewBox="0 0 100 100"
                className="absolute inset-0 h-full w-full animate-spin-slow"
                aria-hidden="true"
            >
                <defs>
                    <path
                        id="badge-circle"
                        d="M 50,50 m -36,0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                        fill="none"
                    />
                </defs>
                <text
                    fill="currentColor"
                    className="text-tier-2 transition-colors duration-500 group-hover:text-primary"
                    style={{ fontSize: "8.5px", letterSpacing: "0.18em" }}
                >
                    <textPath href="#badge-circle" startOffset="0%">
                        {label.repeat(2)}
                    </textPath>
                </text>
            </svg>

            <span className="absolute inset-0 flex items-center justify-center">
                <ArrowUpRight className="h-7 w-7 text-tier-1 transition-all duration-500 group-hover:rotate-45 group-hover:text-primary" />
            </span>
        </button>
    );
};

export default RotatingBadge;
