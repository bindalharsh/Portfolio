import {
  Award,
  Briefcase,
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
  <div className="flex flex-wrap gap-x-4 gap-y-2 text-slate-400 text-sm">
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
        className="px-3 py-1 bg-slate-700/50 text-cyan-400 rounded-full text-sm border border-slate-600"
      >
        {skill}
      </span>
    ))}
  </div>
);

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Work Experience
          </span>
        </h2>

        <div className="relative pl-6 sm:pl-10 space-y-12">
          <div className="absolute left-0 top-10 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-600 to-transparent"></div>

          {/* Current role */}
          <div className="relative">
            <span className="absolute -left-6 sm:-left-10 top-10 -translate-x-1/2 flex h-5 w-5 items-center justify-center">
              <span className="absolute h-full w-full rounded-full bg-cyan-400/60 animate-ping motion-reduce:animate-none"></span>
              <span className="relative h-4 w-4 rounded-full bg-cyan-400 border-4 border-slate-950"></span>
            </span>

            <div className="rounded-2xl p-px bg-gradient-to-br from-cyan-400/70 via-slate-700 to-blue-600/70 shadow-2xl shadow-cyan-500/10">
              <div className="rounded-2xl bg-slate-900 p-6 sm:p-8 space-y-8">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold text-slate-100">
                      {currentRole.company}
                    </h3>
                    <p className="text-xl font-semibold text-cyan-400">
                      {currentRole.title}
                    </p>
                    <RoleMeta
                      location={currentRole.location}
                      duration={currentRole.duration}
                    />
                  </div>

                  <div className="flex items-center gap-4 rounded-xl border border-yellow-500/30 bg-yellow-500/10 p-4 lg:max-w-sm">
                    <Award className="shrink-0 text-yellow-400" size={36} />
                    <div>
                      <p className="font-bold text-yellow-300">
                        {currentRole.award.name}
                      </p>
                      <p className="text-sm text-slate-300">
                        {currentRole.award.reason}
                      </p>
                    </div>
                  </div>
                </div>

                <dl className="grid grid-cols-2 lg:grid-cols-4 gap-6 border-y border-slate-800 py-6">
                  {currentRole.stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse justify-end">
                      <dt className="text-sm text-slate-400">{stat.label}</dt>
                      <dd className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="grid md:grid-cols-2 gap-x-10 gap-y-8">
                  {currentRole.highlights.map(({ icon: Icon, title, text }) => (
                    <li key={title} className="flex gap-4 group">
                      <div className="h-fit shrink-0 p-2 bg-cyan-500/10 rounded-lg group-hover:bg-cyan-500/20 transition-colors">
                        <Icon className="text-cyan-400" size={22} />
                      </div>
                      <div>
                        <h4 className="font-semibold text-slate-100 mb-1">
                          {title}
                        </h4>
                        <p className="text-slate-400 leading-relaxed">{text}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <SkillTags skills={currentRole.skills} />
              </div>
            </div>
          </div>

          {/* Earlier roles */}
          {earlierRoles.map((role) => (
            <div key={role.company} className="relative">
              <span className="absolute -left-6 sm:-left-10 top-10 -translate-x-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-950"></span>

              <div className="bg-slate-800/50 rounded-xl p-6 sm:p-8 border border-slate-700 hover:border-cyan-500/50 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-cyan-500/10 rounded-lg">
                    <Briefcase className="text-cyan-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-200">
                    {role.title}
                  </h3>
                </div>

                <div className="mb-6 space-y-2">
                  <p className="text-xl font-semibold text-cyan-400">
                    {role.company}
                  </p>
                  <RoleMeta location={role.location} duration={role.duration} />
                </div>

                <ul className="space-y-3 mb-6">
                  {role.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="text-cyan-400">•</span>
                      <span className="text-slate-300 leading-relaxed">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>

                <SkillTags skills={role.skills} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
