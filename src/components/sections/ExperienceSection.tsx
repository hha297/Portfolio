import { ExperienceTimeline } from '../experience/ExperienceTimeline';
import { SectionHeading } from '../ui/SectionHeading';

export function ExperienceSection() {
  return (
    <section id="experience" className="section-pad relative border-b border-line py-14 md:py-24">
      <div className="container-shell">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Roles where I shipped operational software and product features."
          description="Professional work from the software development CV — warranty operations, mobile product delivery, and frontend systems with AI and payments."
        />
        <ExperienceTimeline />
      </div>
    </section>
  );
}
