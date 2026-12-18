import { Code2, Database, Cloud, Wrench, Globe, Shield } from "lucide-react";
import Section from "./Section";

const expertise = [
  {
    title: "Development Practices",
    items: [
      "Optimization Algorithms",
      "Web Services",
      "Collaborative Development",
      "Agile Methodology",
    ],
  },
  {
    title: "Systems Knowledge",
    items: [
      "Operating Systems",
      "Network Architecture",
      "Routing & Switching",
      "System Design",
    ],
  },
];

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: Code2,
      skills: [
        "C",
        "C++",
        "Java",
        "Kotlin",
        "Python",
        "JavaScript",
        "PHP",
        "SQL",
        "TypeScript",
        "Delphi",
      ],
    },
    {
      title: "Web Technologies",
      icon: Globe,
      skills: [
        "HTML",
        "CSS",
        "React.js",
        "Node.js",
        "Express.js",
        "REST APIs",
        "Spring Boot",
        "Microservices",
        "JWT",
        "Socket.io",
      ],
    },
    {
      title: "Database Management",
      icon: Database,
      skills: [
        "MongoDB",
        "MySQL",
        "PostgreSQL",
        "MSSQL",
        "DBMS",
        "Redis",
        "Database Design",
        "Query Optimization",
      ],
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      skills: [
        "AWS EC2",
        "S3",
        "Lambda",
        "RDS",
        "IAM",
        "VPC",
        "CloudWatch",
        "Docker",
        "Kubernetes",
        "Apache Kafka",
        "CI/CD",
        "Jenkins",
        "Grafana",
        "Datadog",
        "Git",
        "GitHub",
        "Postman",
      ],
    },
    {
      title: "Software Development",
      icon: Wrench,
      skills: [
        "Data Structures",
        "Algorithms",
        "OOP",
        "System Design",
        "SDLC",
        "Agile",
      ],
    },
    {
      title: "AI/ML & Computer Vision",
      icon: Shield,
      skills: [
        "OpenCV",
        "NumPy",
        "Pandas",
        "scikit-learn",
        "Matplotlib",
        "TensorFlow",
        "Keras",
        "Seaborn",
        "PyTorch",
      ],
    },
  ];

  return (
    <Section id="skills" title="Technical Skills">
      <dl>
        {skillCategories.map(({ title, icon: Icon, skills }) => (
          <div
            key={title}
            className="grid md:grid-cols-[19rem_1fr] gap-x-16 gap-y-4 border-t border-line py-7"
          >
            <dt className="flex items-center gap-3 self-start font-display text-xl font-semibold">
              <Icon size={24} className="text-gold shrink-0" />
              {title}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3.5 py-1.5 bg-raised rounded-md font-medium"
                >
                  {skill}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid md:grid-cols-[19rem_1fr] gap-x-16 gap-y-6 border-t border-line pt-10 mt-3">
        <h3 className="text-2xl font-extrabold text-gold">
          Additional Expertise
        </h3>
        <div className="grid sm:grid-cols-2 gap-8">
          {expertise.map((group) => (
            <div key={group.title}>
              <h4 className="text-lg font-semibold mb-3">{group.title}</h4>
              <ul className="space-y-2 list-disc pl-5 marker:text-leaf text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Skills;
