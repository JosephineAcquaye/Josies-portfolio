import { ArrowUpRight } from "lucide-react";
import { additionalWork, projects } from "../../data/projects";
import Reveal from "../animations/Reveal";
import Section from "../ui/Section";
import SectionHeading from "../ui/SectionHeading";

const WorkRow = ({ project }) => {
    const Wrapper = project.demoUrl ? "a" : "div";
    const linkProps = project.demoUrl
        ? {
              href: project.demoUrl,
              target: "_blank",
              rel: "noopener noreferrer"
          }
        : {};

    return (
        <Wrapper
            {...linkProps}
            className="group block border-b hairline py-8 transition-colors duration-500 hover:border-primary"
        >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
                {/* Index */}
                <span className="eyebrow text-tier-3 shrink-0 pt-2 lg:w-16">
                    ({project.index})
                </span>

                {/* Title + description */}
                <div className="flex-1">
                    <h3 className="flex items-center gap-3 text-3xl leading-tight transition-colors duration-500 group-hover:text-primary sm:text-4xl lg:text-5xl">
                        {project.title}
                        {project.demoUrl && (
                            <ArrowUpRight className="h-6 w-6 shrink-0 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" />
                        )}
                    </h3>

                    <p className="mt-4 max-w-2xl text-sm leading-relaxed text-tier-3 sm:text-base">
                        {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="rounded-full border hairline px-3 py-1 text-xs text-tier-3 transition-colors duration-500 group-hover:text-tier-2"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Meta */}
                <div className="flex shrink-0 items-baseline gap-4 lg:w-44 lg:flex-col lg:items-end lg:gap-2">
                    <span className="text-sm text-tier-2">{project.year}</span>
                    <span className="eyebrow text-tier-3">{project.category}</span>
                </div>
            </div>
        </Wrapper>
    );
};

const Work = () => {
    return (
        <Section id="work">
            <SectionHeading
                eyebrow="Selected work"
                note="From zero to one"
                title={
                    <>
                        Things I have
                        <br />
                        designed and shipped.
                    </>
                }
            />

            <div className="mt-16 border-t hairline">
                {projects.map((project) => (
                    <Reveal key={project.id}>
                        <WorkRow project={project} />
                    </Reveal>
                ))}
            </div>

            {/* Secondary index */}
            <div className="mt-20">
                <Reveal>
                    <p className="eyebrow text-tier-3 border-b hairline pb-5">
                        (Also delivered)
                    </p>
                </Reveal>

                <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3">
                    {additionalWork.map((item, i) => (
                        <Reveal key={item.id} delay={i * 70}>
                            <div className="h-full border-b hairline py-7 pr-6">
                                <div className="flex items-baseline justify-between gap-4">
                                    <span className="eyebrow text-tier-3">({item.index})</span>
                                    <span className="text-xs text-tier-4">
                                        {item.year}
                                    </span>
                                </div>
                                <h4 className="mt-4 text-xl leading-snug text-tier-1">
                                    {item.title}
                                </h4>
                                <p className="mt-3 text-sm leading-relaxed text-tier-3">
                                    {item.description}
                                </p>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default Work;
