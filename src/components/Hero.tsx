import { FileText, Github, Linkedin, Mail, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import ProfileImg from "../image/Profile_new.jpg";
import CareerTrace from "./CareerTrace";

const titles = [
  "Software Developer",
  "Competitive Programmer",
  "Full Stack Developer",
];

const Hero = () => {
  const [displayText, setDisplayText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = titles[titleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          // typing
          setDisplayText(currentTitle.slice(0, charIndex + 1));
          setCharIndex(charIndex + 1);

          if (charIndex + 1 === currentTitle.length) {
            // full word typed, start deleting after a pause
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          // deleting
          setDisplayText(currentTitle.slice(0, charIndex - 1));
          setCharIndex(charIndex - 1);

          if (charIndex - 1 === 0) {
            // deleted completely, move to next word
            setIsDeleting(false);
            setTitleIndex((titleIndex + 1) % titles.length);
          }
        }
      },
      isDeleting ? 100 : 150
    ); // faster deleting

    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, titleIndex]);

  return (
    <section id="hero" className="pt-28 lg:pt-32 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center mb-14">
          <div>
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold tracking-tight leading-[0.95] mb-6">
              Harsh Bindal
            </h1>

            <p className="min-h-[2.25rem] text-2xl sm:text-3xl font-semibold text-gold mb-4">
              {displayText}
              <span className="caret font-normal" aria-hidden="true">
                |
              </span>
            </p>

            <p className="text-lg text-muted leading-relaxed max-w-xl mb-8">
              DSA Enthusiast | Java & Spring Boot Backend Developer | IIIT Surat
              ECE | Building Scalable Web Apps
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <a
                href="https://drive.google.com/drive/folders/1FcFyc1TUCpKw9rDDfL9k281j1mOsipn6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-gold hover:bg-gold-light text-ink font-semibold rounded-lg transition-colors"
              >
                <FileText size={20} />
                <span>Resume</span>
              </a>
              <a
                href="https://www.linkedin.com/in/harsh-bindal-49546522b"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-line hover:border-gold hover:text-gold rounded-lg transition-colors"
              >
                <Linkedin size={20} />
                <span>LinkedIn</span>
              </a>
              <a
                href="https://github.com/bindalharsh"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 border border-line hover:border-gold hover:text-gold rounded-lg transition-colors"
              >
                <Github size={20} />
                <span>GitHub</span>
              </a>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-3 text-muted">
              <a
                href="mailto:bindalharsh025@gmail.com"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Mail size={18} />
                <span>bindalharsh025@gmail.com</span>
              </a>
              <a
                href="tel:+918302907658"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <Phone size={18} />
                <span>+91 8302907658</span>
              </a>
            </div>
          </div>

          <img
            src={ProfileImg}
            alt="Harsh Bindal"
            className="order-first md:order-none w-36 md:w-64 lg:w-80 aspect-square md:aspect-[4/5] object-cover rounded-3xl"
          />
        </div>

        <CareerTrace />
      </div>
    </section>
  );
};

export default Hero;
