import { GraduationCap, MapPin, Calendar } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-900/50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm Harsh Bindal, currently working as a Software Engineer at
              PharmEasy. As a passionate software engineer, I enjoy solving
              complex problems and building scalable applications that create
              real-world impact.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              My expertise lies in Java, Spring Boot, Kotlin, Kafka, Redis, SQL,
              REST APIs, and System Design. I enjoy designing
              efficient, scalable, and reliable systems while continuously
              learning modern technologies and engineering practices.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              At PharmEasy, I build and secure backend services for diagnostic
              orders, reports, and phlebo operations. I received the{" "}
              <strong className="text-yellow-400">
                Extra Mile Maestro Award
              </strong>{" "}
              for ownership and contributions beyond my core responsibilities.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              My journey in software engineering has been driven by continuous
              learning and problem-solving. With 1000+ problems solved across
              coding platforms, I've achieved Knight on LeetCode, 3⭐ on
              CodeChef, and active coding experience on Codeforces.
            </p>

            <p className="text-lg text-slate-300 leading-relaxed">
              Let's connect! Whether it's discussing technology, collaborating
              on projects, or exploring new opportunities, I'm always open to
              connecting with like-minded people.
            </p>
          </div>

          {/* <div className="space-y-6">
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/10 rounded-lg">
                  <GraduationCap className="text-cyan-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Education</h3>
                  <p className="text-slate-300 font-medium">
                    Bachelor of Technology
                  </p>
                  <p className="text-slate-400">
                    Electronics and Communication
                  </p>
                  <p className="text-cyan-400 font-medium mt-1">
                    CGPA: 8.33/10
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <MapPin className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Location</h3>
                  <p className="text-slate-300">
                    Indian Institute of Information Technology Surat
                  </p>
                  <p className="text-slate-400">Surat, Gujarat, India</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-500/10 rounded-lg">
                  <Calendar className="text-green-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Timeline</h3>
                  <p className="text-slate-300">December 2021 - August 2025</p>
                  <p className="text-slate-400">B.Tech Graduate</p>
                </div>
              </div>
            </div>
          </div>
          
          */}

          <div className="space-y-6">
            {/* Education Block */}
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-cyan-500/10 rounded-lg">
                  <GraduationCap className="text-cyan-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Education</h3>
                  <p className="text-slate-300 font-medium">
                    Bachelor of Technology
                  </p>
                  <p className="text-slate-300 font-medium">
                    Indian Institute of Information Technology Surat
                  </p>
                  <p className="text-slate-400">
                    Electronics and Communication
                  </p>
                  <p className="text-slate-400">Surat, Gujarat, India</p>
                  <p className="text-slate-400">December 2021 - August 2025</p>
                  <p className="text-cyan-400 font-medium mt-1">
                    CGPA: 8.33/10
                  </p>
                </div>
              </div>
            </div>

            {/* Location Block */}
            <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700 hover:border-cyan-500/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-500/10 rounded-lg">
                  <MapPin className="text-blue-400" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Location</h3>
                  <p className="text-slate-300">
                    Current: HSR Layout, Bangalore, Karnataka, 560102
                  </p>
                  <p className="text-slate-300">
                    Native: 22, Nahar Kothi Jagner, Agra, Uttar Pradesh, 283115
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
