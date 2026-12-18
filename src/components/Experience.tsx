import {
  Award,
  Calendar,
  FileDown,
  FileSpreadsheet,
  CalendarClock,
  LockKeyhole,
  MapPin,
  Route,
  ShieldCheck,
  Siren,
  TowerControl,
} from "lucide-react";
import Section from "./Section";

const currentRole = {
  title: "Software Engineer",
  company: "PharmEasy",
  location: "Bengaluru, Karnataka, India",
  duration: "Nov 2025 – Present",
  award: {
    name: "Extra Mile Maestro Award",
    reason: "For ownership and contributions beyond core responsibilities",
  },
  stats: [
    { value: "40+", label: "Production incidents resolved" },
    { value: "3 yrs", label: "Of reports & receipts made retrievable" },
    { value: "4", label: "Spring Boot services security-hardened" },
    { value: "7d → 12h", label: "S3 URL expiry reduced" },
  ],
  highlights: [
    {
      icon: TowerControl,
      title: "Control Tower",
      text: "Built an ops module in Java/Spring Boot that lets support agents resolve stuck diagnostic orders through self-serve reassignment, order edits, and payment links, eliminating manual engineering escalations.",
    },
    {
      icon: LockKeyhole,
      title: "Secure Public Gateway",
      text: "Secured Control Tower APIs with Keycloak-brokered Google SSO, JWT/RBAC, pincode/cluster data scoping, per-user/IP rate limiting, and identity-linked audit logging.",
    },
    {
      icon: Route,
      title: "Async Geocoding Pipeline",
      text: "Decoupled geocoding from order creation using Kafka, Google Geocoding API, and Redis, with coordinate validation and pincode-centroid fallback (>25 km) to power nearest-phlebo assignment.",
    },
    {
      icon: CalendarClock,
      title: "Phlebo Capacity Management",
      text: "Migrated capacity management from OMS to UAP in Kotlin/Spring Boot with D–D+7 slot grids, leave/block controls, and hierarchy-based access, pushing filtering and pagination to SQL for fast large-view retrieval.",
    },
    {
      icon: FileDown,
      title: "Report Archive & QR Verification",
      text: "Enabled 3-year report and receipt retrieval via Kafka ingestion, 90-day live/archive routing, and S3 pre-signed URLs. Built QR authenticity checks with encrypted tokens and tiered rate limiting.",
    },
    {
      icon: FileSpreadsheet,
      title: "Invoice Processing for ASN",
      text: "Integrated a secondary PDF-to-CSV invoice provider using factory-based routing, Redis feature-flag rollout, Kafka webhooks, polling, and automatic fallback.",
    },
    {
      icon: ShieldCheck,
      title: "Security Hardening",
      text: "Hardened 4 Java/Spring Boot services: migrated to AWS STS role assumption, cut S3 URL expiry from 7 days to 12 hours, added Hibernate Envers finance auditing, and enforced Apache Tika magic-byte upload checks.",
    },
    {
      icon: Siren,
      title: "Production Reliability",
      text: "Resolved 40+ incidents across orders, reports, pricing, and booking via Datadog traces and SQL stored-procedure fixes, and improved notification reliability with Redis caching and delayed Kafka retries.",
    },
  ],
  skills: [
    "Java",
    "Kotlin",
    "Spring Boot",
    "Kafka",
    "Redis",
    "SQL",
    "PostgreSQL",
    "MSSQL",
    "MongoDB",
    "AWS S3 / STS",
    "Keycloak",
    "Datadog",
    "Microservices",
  ],
};

const earlierRoles = [
  {
    title: "SAP ABAP Internship",
    company: "Softfairy Consulting",
    location: "Gurugram",
    duration: "Aug 2025 – Sept 2025",
    points: [
      "Implemented CRUD operations on student master tables using 1 and 2-screen TMG efficiently, handling validations.",
      "Developed ALV reports, module pool programs, and interactive frontend screens for seamless data entry and display.",
      "Created Excel upload/download, PDF export, and calculators using function modules, classes, and Forms effectively.",
      "Worked on SAP CRM, BOL, and optimized ABAP programs to manage transactions and business partners efficiently.",
    ],
    skills: [
      "SAP ABAP",
      "SAP CRM",
      "BOL Framework",
      "ALV Reports",
      "TMG (1-screen & 2-screen)",
      "Function Modules & Classes",
      "PDF Export",
      "Business Partner & Transaction Management",
    ],
  },
  {
    title: "Software Developer Intern",
    company: "Sahajanand Technology Private Ltd.",
    location: "Surat, Gujarat, India",
    duration: "Jan 2025 – May 2025",
    points: [
      "Built real-time monitoring dashboards, fault alerts, and reporting for 2,000+ diamond-processing projects using Delphi, MySQL, and REST APIs, enabling proactive maintenance and reducing downtime.",
      "Implemented RBAC with employee-role mapping, HTML-to-PDF exports, and Fishbowl inventory sync using Delphi-FMX and JWT to secure access and automate operational workflows.",
    ],
    skills: [
      "Delphi (FMX)",
      "MySQL",
      "REST APIs",
      "JWT",
      "RBAC",
      "Real-time Dashboards",
    ],
  },
];

const RoleMeta = ({
  location,
  duration,
}: {
  location: string;
  duration: string;
}) => (
  <div className="flex flex-wrap gap-x-4 gap-y-2 text-muted text-sm">
    <div className="flex items-center gap-2">
      <MapPin size={16} />
      <span>{location}</span>
    </div>
    <div className="flex items-center gap-2">
      <Calendar size={16} />
      <span>{duration}</span>
    </div>
  </div>
);

const SkillTags = ({ skills }: { skills: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {skills.map((skill) => (
      <span
        key={skill}
        className="px-3 py-1 bg-raised text-leaf rounded-md text-sm"
      >
        {skill}
      </span>
    ))}
  </div>
);

const Experience = () => {
  return (
    <Section id="experience" title="Work Experience">
      {/* Current role */}
      <div className="grid lg:grid-cols-[19rem_1fr] gap-10 lg:gap-16">
        <div className="lg:sticky lg:top-28 self-start space-y-6">
          <div className="space-y-2">
            <h3 className="text-4xl font-extrabold">{currentRole.company}</h3>
            <p className="text-xl font-semibold text-gold">
              {currentRole.title}
            </p>
            <RoleMeta
              location={currentRole.location}
              duration={currentRole.duration}
            />
          </div>

          <div className="rounded-xl bg-gold text-ink p-5">
            <Award size={32} className="mb-3" />
            <p className="font-display text-xl font-extrabold leading-tight mb-1">
              {currentRole.award.name}
            </p>
            <p className="text-sm font-medium">{currentRole.award.reason}</p>
          </div>

          <SkillTags skills={currentRole.skills} />
        </div>

        <div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 pb-10">
            {currentRole.stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col-reverse justify-end"
              >
                <dt className="text-muted">{stat.label}</dt>
                <dd className="font-display text-4xl sm:text-5xl font-extrabold text-gold mb-1">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <ul>
            {currentRole.highlights.map(({ icon: Icon, title, text }) => (
              <li
                key={title}
                className="grid sm:grid-cols-[13rem_1fr] gap-x-8 gap-y-2 border-t border-line py-6"
              >
                <h4 className="flex items-start gap-3 text-lg font-semibold leading-snug">
                  <Icon className="text-leaf shrink-0 mt-0.5" size={22} />
                  {title}
                </h4>
                <p className="text-muted leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Earlier roles */}
      {earlierRoles.map((role) => (
        <div
          key={role.company}
          className="grid lg:grid-cols-[19rem_1fr] gap-6 lg:gap-16 border-t border-line pt-12 mt-12"
        >
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold">{role.company}</h3>
            <p className="text-lg font-semibold text-leaf">{role.title}</p>
            <RoleMeta location={role.location} duration={role.duration} />
          </div>

          <div>
            <ul className="space-y-3 mb-6 list-disc pl-5 marker:text-leaf">
              {role.points.map((point) => (
                <li key={point} className="text-muted leading-relaxed">
                  {point}
                </li>
              ))}
            </ul>
            <SkillTags skills={role.skills} />
          </div>
        </div>
      ))}
    </Section>
  );
};

export default Experience;
