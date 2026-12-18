import { GraduationCap, MapPin } from "lucide-react";
import Section from "./Section";

const About = () => {
  return (
    <Section id="about" title="About Me" tinted>
      <div className="grid lg:grid-cols-[1.6fr_1fr] gap-12 lg:gap-20">
        <div className="space-y-6 max-w-2xl">
          <p className="text-2xl leading-relaxed">
              I'm Harsh Bindal, currently working as a Software Engineer at
              PharmEasy. As a passionate software engineer, I enjoy solving
              complex problems and building scalable applications that create
              real-world impact.
          </p>
          <p className="text-lg text-muted leading-relaxed">
              My expertise lies in Java, Spring Boot, Kotlin, Kafka, Redis, SQL,
              REST APIs, and System Design. I enjoy designing
              efficient, scalable, and reliable systems while continuously
              learning modern technologies and engineering practices.
          </p>
          <p className="text-lg text-muted leading-relaxed">
              At PharmEasy, I build and secure backend services for diagnostic
              orders, reports, and phlebo operations. I received the{" "}
              <strong className="text-gold">
                Extra Mile Maestro Award
              </strong>{" "}
              for ownership and contributions beyond my core responsibilities.
          </p>
          <p className="text-lg text-muted leading-relaxed">
              My journey in software engineering has been driven by continuous
              learning and problem-solving. With 1000+ problems solved across
              coding platforms, I've achieved Knight on LeetCode, 3⭐ on
              CodeChef, and active coding experience on Codeforces.
          </p>
          <p className="text-lg text-muted leading-relaxed">
              Let's connect! Whether it's discussing technology, collaborating
              on projects, or exploring new opportunities, I'm always open to
              connecting with like-minded people.
          </p>
        </div>

        <div className="space-y-10">
          <div>
            <h3 className="flex items-center gap-3 text-2xl font-semibold mb-3">
              <GraduationCap className="text-gold" size={26} />
              Education
            </h3>
            <p className="font-semibold">Bachelor of Technology</p>
            <p className="font-semibold">
              Indian Institute of Information Technology Surat
            </p>
            <p className="text-muted">Electronics and Communication</p>
            <p className="text-muted">Surat, Gujarat, India</p>
            <p className="text-muted">December 2021 - August 2025</p>
            <p className="text-gold font-semibold mt-2">CGPA: 8.33/10</p>
          </div>

          <div className="border-t border-line pt-10">
            <h3 className="flex items-center gap-3 text-2xl font-semibold mb-3">
              <MapPin className="text-gold" size={26} />
              Location
            </h3>
            <p className="text-muted">
              Current: HSR Layout, Bangalore, Karnataka, 560102
            </p>
            <p className="text-muted mt-2">
              Native: 22, Nahar Kothi Jagner, Agra, Uttar Pradesh, 283115
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
