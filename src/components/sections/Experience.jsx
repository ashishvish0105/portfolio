import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { SectionHeader } from "./About";

const items = [
  {
    company: "Freelance / Personal Project · eMyShop",
    role: "Full Stack Developer",
    period: "May 2026 - Present",
    location: "Navsari, India",
    highlights: [
      "Designed and built an e-commerce and inventory management platform from scratch using Angular, ASP.NET Core Web API, SQL Server, and Microsoft Azure.",
      "Developed 50+ APIs and core product, category, inventory, customer, and order management modules.",
      "Implemented authentication and authorization, plus dashboard and reporting features.",
      "Continue to enhance functionality and integrate frontend screens with backend APIs.",
    ],
    tags: ["Angular", "ASP.NET Core Web API", "SQL Server", "Microsoft Azure fundamentals"],
    active: true,
  },
  {
    company: "MegaMinds Tech Private Limited",
    role: "Full Stack Developer (Angular & .NET)",
    period: "May 2025 - April 2026",
    location: "Surat, India",
    highlights: [
      "Developed and maintained 30+ RESTful APIs using ASP.NET Core Web API and built frontend features using Angular.",
      "Integrated frontend components with backend APIs to display claimant data and insurance claim details.",
      "Integrated GCP-based data pipelines to receive and process claimant data within the platform.",
      "Developed Utility and Workbench modules, including review and verification screens to support data validation and claims processing.",
      "Identified and resolved application issues, fixed bugs, and delivered production enhancements.",
      "Maintained existing features and implemented enhancements to improve application performance and reliability.",
      "Collaborated with five developers, a Team Lead, and a Project Manager to deliver project requirements.",
    ],
    tags: ["Angular", "ASP.NET Core Web API", "C#", "SQL Server", "Docker", "Google Cloud Platform (GCP)", "Microsoft Azure"],
  },
  {
    company: "Freelance · Atual Trader",
    role: "Full Stack Developer",
    period: "September 2024 - April 2025",
    highlights: [
      "Developed a wholesale trading and inventory management web application using ASP.NET Core MVC and SQL Server.",
      "Implemented product, stock, inventory, and vendor management workflows.",
      "Reduced API response time from approximately two minutes to two seconds and improved page loading through optimization and UI redesign.",
    ],
    tags: ["ASP.NET Core MVC", "SQL Server", "API Optimization"],
  },
  {
    company: "Vision Infotech",
    role: "Full Stack Developer · Angular, React & .NET",
    period: "April 2022 - September 2024",
    location: "Navsari, India",
    highlights: [
      "GHI Portal: Built service-management screens and APIs, integrated Google Maps for location tracking and service validation, and delivered DevExpress dashboards, reports, and data grids.",
      "Cloud Labs: Maintained an event-management application supporting 40+ events, with registration and automated email notifications.",
      "Amazon Tools: Built data analysis features and SQL Server Excel imports for 10,000+ records; improved bulk insertion and applied the Repository Pattern and role-based access.",
      "AquaFish: Maintained fish and aquarium e-commerce features, improving API and page responsiveness, responsive layouts, and SEO.",
      "Hana: Enhanced an MVC flower-sales and vendor-management application, delivering vendor, customer, product, order, and sales workflows and improving page performance.",
    ],
    tags: ["Angular", "React UI maintenance", "ASP.NET Core MVC", ".NET Web API", "SQL Server", "DevExpress"],
  },
  {
    company: "Goldenmace IT Solutions",
    role: "Web Designer & Frontend Developer",
    period: "April 2021 - March 2022",
    location: "Navsari, India",
    highlights: [
      "Designed and developed responsive websites and WordPress themes using WordPress, HTML5, CSS3, JavaScript, and Tailwind CSS.",
      "Created 20+ premium WordPress themes sold on ThemeForest.",
      "Built responsive layouts to improve usability across screen sizes.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "WordPress", "UI/UX Design"],
  },
];

// TimelineDot component with scroll-triggered animation
function TimelineDot({ isActive, cardRef, index }) {
  const controls = useAnimation();
  const isVisible = useRef(false);

  useEffect(() => {
    const cardElement = cardRef?.current?.[index];
    if (!cardElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isVisible.current) {
            // Card entered viewport - start animation
            isVisible.current = true;
            if (isActive) {
              controls.start({
                scale: [1, 1.8, 1],
                opacity: [0.7, 0, 0.7],
                transition: {
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeOut",
                },
              });
            }
          } else if (!entry.isIntersecting && isVisible.current) {
            // Card left viewport - stop animation
            isVisible.current = false;
            controls.stop();
            controls.set({ scale: 1, opacity: 0.7 });
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "0px",
      }
    );

    observer.observe(cardElement);

    return () => {
      observer.disconnect();
    };
  }, [cardRef, index, controls, isActive]);

  // Check for reduced motion preference
  const prefersReducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    return (
      <div className="absolute left-3 md:left-1/2 top-6 md:top-8 -translate-x-1/2 z-10">
        <div
          className={`size-3 md:size-4 rounded-full ${
            isActive ? "bg-glow shadow-[0_0_16px_var(--color-glow)]" : "bg-border"
          }`}
        />
      </div>
    );
  }

  return (
    <div className="absolute left-3 md:left-1/2 top-6 md:top-8 -translate-x-1/2 z-10">
      <div
        className={`size-3 md:size-4 rounded-full ${
          isActive ? "bg-glow shadow-[0_0_16px_var(--color-glow)]" : "bg-border"
        }`}
      />
      {isActive && (
        <motion.div
          className="absolute inset-0 size-3 md:size-4 rounded-full bg-glow"
          animate={controls}
          initial={{ scale: 1, opacity: 0.7 }}
        />
      )}
    </div>
  );
}

export function Experience() {
  // Create refs for each experience card
  const cardRefs = useRef(items.map(() => null));

  return (
    <section id="experience" className="relative py-20 md:py-32 px-4 md:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader index="03" title="Experience" subtitle="// career history" />

        <div className="mt-12 md:mt-16 relative">
          {/* Timeline Line - Mobile: left side, Desktop: centered */}
          <div className="absolute left-3 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          <div className="space-y-10 md:space-y-16">
            {items.map((item, i) => {
              const setCardRef = (el) => {
                cardRefs.current[i] = el;
              };

              return (
                <div
                  key={item.company}
                  ref={setCardRef}
                  className={`relative md:grid md:grid-cols-2 md:gap-8 lg:gap-16 ${
                    i % 2 === 0 ? "" : "md:grid-flow-col-dense"
                  }`}
                >
                {/* Empty spacer for alternating layout */}
                {i % 2 !== 0 && <div className="hidden md:block" />}

                {/* Timeline Node/Dot with scroll-triggered animation */}
                <TimelineDot isActive={item.active} cardRef={cardRefs} index={i} />

                {/* Experience Card */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className={`relative pl-10 md:pl-0 ${
                    i % 2 === 0 ? "md:mr-auto md:pr-0 md:text-left" : "md:ml-auto md:pl-0 md:text-left"
                  }`}
                >
                  <div className="glass p-5 md:p-6 lg:p-7 hover:border-glow/40 transition-all duration-300 hover:shadow-lg hover:shadow-glow/5">
                    {/* Header: Period + Current Badge */}
                    <div className="flex items-center justify-between mb-3 md:mb-4 flex-wrap gap-2">
                      <span className="font-mono text-[10px] md:text-xs text-glow uppercase tracking-widest">
                        {item.period}
                      </span>
                      {item.active && (
                        <span className="font-mono text-[9px] md:text-[10px] px-2 md:px-3 py-1 bg-glow/10 text-glow border border-glow/30 uppercase tracking-widest">
                          Current
                        </span>
                      )}
                    </div>

                    {/* Company Name */}
                    <h3 className="text-lg md:text-xl lg:text-2xl font-medium text-foreground leading-tight">
                      {item.company}
                    </h3>

                    {/* Role */}
                    <p className="text-sm md:text-base text-muted-foreground mt-2 font-mono">
                      {item.role}
                    </p>

                    {/* Location */}
                    {item.location && (
                      <p className="text-xs md:text-sm text-muted-foreground/80 mt-2 flex items-center gap-1.5">
                        <span className="inline-block w-1 h-1 bg-glow rounded-full" />
                        {item.location}
                      </p>
                    )}

                    {/* Highlights */}
                    <ul className="mt-4 md:mt-5 space-y-2.5 text-sm md:text-base text-muted-foreground leading-relaxed">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-3">
                          <span className="text-glow mt-1 flex-shrink-0">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technology Tags */}
                    <div className="mt-5 md:mt-6 flex flex-wrap gap-2">
                      {item.tags.map((t) => (
                        <span
                          key={t}
                          className="px-2 md:px-3 py-1 text-[10px] md:text-xs font-mono text-muted-foreground border border-border hover:border-glow/50 hover:text-glow/80 transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Empty spacer for alternating layout */}
                {i % 2 === 0 && <div className="hidden md:block" />}
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
