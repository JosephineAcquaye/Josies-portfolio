import { METRICS } from "../../utils/constants";
import Reveal from "../animations/Reveal";
import Section from "../ui/Section";

const Metrics = () => {
    return (
        <Section id="numbers" className="py-20 sm:py-24 lg:py-28">
            <Reveal>
                <div className="flex items-baseline justify-between border-b hairline pb-5">
                    <span className="eyebrow text-tier-3">(By the numbers)</span>
                    <span className="eyebrow text-tier-4">/Measured, not claimed/</span>
                </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                {METRICS.map((metric, i) => (
                    <Reveal key={metric.label} delay={i * 70}>
                        <div className="flex h-full flex-col justify-between border-b hairline py-8 pr-8 sm:min-h-44">
                            <span className="text-[2.75rem] leading-none text-primary sm:text-[3.5rem]">
                                {metric.value}
                            </span>
                            <p className="mt-6 max-w-xs text-sm leading-relaxed text-tier-3">
                                {metric.label}
                            </p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Section>
    );
};

export default Metrics;
