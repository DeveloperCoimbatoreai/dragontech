export interface ServiceLayer {
  id: string
  title: string
  shortDesc: string
  fullDesc: string
  deliverables: string[]
  sla: string
  image: string
}

export interface ProductFamily {
  id: 'servers' | 'network' | 'email' | 'antivirus'
  code: string
  title: string
  subtitle: string
  description: string
  specs: { label: string; value: string }[]
  capabilities: string[]
  image: string
}

export interface MetroHub {
  id: 'chennai' | 'hyderabad' | 'bangalore'
  city: string
  role: string
  address: string
  phone: string
  email: string
  supportHighlight: string
  coords: string
}

export const DRAGON_COMPANY = {
  name: 'Dragon TechSolutions',
  legalName: 'Dragon TechSolutions Pvt. Ltd.',
  certification: 'ISO 27001:2002',
  experience: '10+ Years',
  copyright: '© 2026 Dragon TechSolutions Pvt. Ltd.',
  heroImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2400&q=90',
  campusImage: '/images/about-campus.jpg',
  socials: {
    whatsapp: 'https://api.whatsapp.com/send/?phone=919342252587&text&type=phone_number&app_absent=0',
    instagram: 'https://www.instagram.com/dragon_techsolutions/',
    facebook: 'https://www.facebook.com/profile.php?id=100064042804858',
  },
}

export const SERVICE_LAYERS: ServiceLayer[] = [
  {
    id: 'infrastructure',
    title: 'IT Infrastructure Management',
    shortDesc: 'Virtualization, hardware lifecycle, data center architecture & 24/7 monitoring.',
    fullDesc:
      'We design, stage, and operate high-availability enterprise data centers. From hyper-converged virtualization clusters to redundant storage fabrics, our in-house engineers guarantee deterministic uptime.',
    deliverables: [
      'Bare-metal & hyper-converged datacenter architecture',
      'VMware, Hyper-V & KVM virtualization orchestration',
      '24/7 proactive NOC telemetry & automated failover',
      'End-to-end hardware lifecycle & capacity engineering',
    ],
    sla: '99.98% Uptime SLA • 4-Hour On-Site Metro Response',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=90',
  },
  {
    id: 'cloud',
    title: 'Cloud Services',
    shortDesc: 'Hybrid/enterprise cloud migration, elasticity, backup & disaster recovery.',
    fullDesc:
      'Transition mission-critical workloads to private, hybrid, or public cloud with zero operational disruption. Engineered for elastic scale, automated geo-replication, and disciplined FinOps governance.',
    deliverables: [
      'Zero-downtime hybrid & enterprise cloud migrations',
      'Automated disaster recovery & immutable cloud backups',
      'Zero-trust landing zones & identity governance',
      'Continuous workload rightsizing & cost optimization',
    ],
    sla: 'RPO < 15m • RTO < 30m Automated Failover',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=2000&q=90',
  },
  {
    id: 'security',
    title: 'Security Solutions',
    shortDesc: 'Zero-trust defense, network security, compliance & Strategic IT Audits.',
    fullDesc:
      'Rooted in our ISO 27001:2002 certification, we fortify enterprise perimeters and internal networks against ransomware, lateral intrusion, and compliance drift through forensic Strategic IT Audits.',
    deliverables: [
      'Strategic IT Audits & ISO 27001:2002 gap remediation',
      'Zero-trust network segmentation & perimeter hardening',
      'Vulnerability Assessment & Penetration Testing (VAPT)',
      '24/7 threat detection, SIEM & incident containment',
    ],
    sla: 'ISO 27001:2002 Aligned • Sub-15m Incident Triage',
    image: '/images/service-security.jpg',
  },
  {
    id: 'systems',
    title: 'Systems Management',
    shortDesc: 'OS/server administration, patch automation, and endpoint efficiency.',
    fullDesc:
      'Eliminate configuration drift and manual maintenance overhead across multi-branch fleets. We automate OS hardening, security patching, directory governance, and real-time fleet health.',
    deliverables: [
      'Centralized Windows, Linux & macOS server administration',
      'Zero-touch automated patch & compliance pipelines',
      'Active Directory, IAM & group policy architecture',
      'Proactive performance tuning & asset telemetry',
    ],
    sla: '< 15m Mean Time to Respond (MTTR)',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=90',
  },
  {
    id: 'communications',
    title: 'Unified Communications',
    shortDesc: 'Enterprise voice, video, messaging & seamless team collaboration.',
    fullDesc:
      'Unify distributed offices, plants, and leadership teams with encrypted, QoS-prioritized voice and HD video architectures engineered for zero-jitter clarity.',
    deliverables: [
      'Enterprise VoIP, SIP trunking & IP-PBX infrastructure',
      'Boardroom AV & HD video conferencing ecosystems',
      'Encrypted enterprise messaging & collaborative suites',
      'Multi-branch QoS voice routing & failover',
    ],
    sla: '99.9% Voice QoS • Multi-Branch Redundancy',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=90',
  },
]

export const PRODUCT_FAMILIES: ProductFamily[] = [
  {
    id: 'servers',
    code: 'COMPUTE & STORAGE',
    title: 'Servers & Storage',
    subtitle: 'High-availability compute nodes & scalable enterprise storage racks.',
    description:
      'Built for mission-critical ERP, virtualization, and database workloads. Pre-staged and burn-in tested by our in-house engineers with N+1 power redundancy and all-flash NVMe tiers.',
    specs: [
      { label: 'Form Factor', value: '1U / 2U / 4U Rack & Tower Clusters' },
      { label: 'Storage Fabric', value: 'All-Flash NVMe, SAN & Hybrid NAS' },
      { label: 'Redundancy', value: 'N+1 PSU & Active-Active Controllers' },
      { label: 'Interconnect', value: '25GbE / 100GbE / 32G Fibre Channel' },
    ],
    capabilities: [
      'Certified for VMware, Hyper-V, Nutanix & Red Hat',
      'Hardware-level RAID fault tolerance & hot-swap bays',
      '4-hour on-site spare replacement across Chennai, Hyderabad & Bangalore',
    ],
    image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=2000&q=90',
  },
  {
    id: 'network',
    code: 'PERIMETER HARDWARE',
    title: 'Network Appliances',
    subtitle: 'Enterprise firewalls, managed L2/L3 switches & SD-WAN routing hardware.',
    description:
      'Wire-speed deep packet inspection without latency bottlenecks. Hardware-accelerated IPSec VPNs, multi-link SD-WAN orchestration, and non-blocking core switching.',
    specs: [
      { label: 'NGFW Throughput', value: 'Up to 80 Gbps Deep Packet Inspection' },
      { label: 'Switching', value: '10G / 40G / 100G Managed L2/L3 Fabric' },
      { label: 'Routing', value: 'BGP, OSPF & Multi-WAN SD-WAN' },
      { label: 'High Availability', value: 'Active-Active / Active-Passive HA' },
    ],
    capabilities: [
      'TLS 1.3 encrypted traffic inspection at line rate',
      'Centralized multi-branch policy & VPN orchestration',
      'Automated threat intelligence signature updates',
    ],
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=2000&q=90',
  },
  {
    id: 'email',
    code: 'CORPORATE MESSAGING',
    title: 'Email Solutions',
    subtitle: 'Encrypted corporate mail gateways, anti-phishing & compliance archiving.',
    description:
      'Hardened enterprise email architectures featuring end-to-end TLS 1.3 encryption, strict DMARC/DKIM enforcement, zero-day attachment sandboxing, and immutable audit archiving.',
    specs: [
      { label: 'Encryption', value: 'AES-256 At-Rest / TLS 1.3 In-Transit' },
      { label: 'Compliance', value: 'ISO 27001, GDPR & Immutable Archiving' },
      { label: 'Threat Filter', value: '99.99% BEC & Phishing Interception' },
      { label: 'Deployment', value: 'On-Premise, Hybrid or Sovereign Cloud' },
    ],
    capabilities: [
      'Zero-downtime mailbox migration from legacy mail servers',
      'Granular outbound Data Loss Prevention (DLP) policies',
      'Instant e-discovery & legal hold archiving console',
    ],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=2000&q=90',
  },
  {
    id: 'antivirus',
    code: 'ENDPOINT DEFENSE',
    title: 'Antivirus Solutions',
    subtitle: 'Real-time endpoint protection, behavioral EDR & ransomware containment.',
    description:
      'Autonomous behavioral defense across workstations, servers, and remote fleets. Sub-second threat isolation, instant ransomware rollback, and centralized SOC telemetry.',
    specs: [
      { label: 'Engine', value: 'Behavioral EDR + Exploit Prevention' },
      { label: 'Containment', value: 'Sub-Second Automated Host Isolation' },
      { label: 'OS Support', value: 'Windows, Linux, macOS & Server OS' },
      { label: 'Footprint', value: '< 1.5% CPU Overhead' },
    ],
    capabilities: [
      'Real-time ransomware encryption block & file rollback',
      'Unified single-pane fleet health & vulnerability dashboard',
      'Direct escalation into Dragon 24/7 security response',
    ],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=90',
  },
]

export const PILLARS = [
  {
    title: 'Expert Team',
    desc: 'Certified in-house systems architects, cloud engineers, and ISO security auditors—never outsourced, always accountable.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1600&q=85',
  },
  {
    title: 'Custom Solutions',
    desc: 'Every topology is engineered from first principles around your exact workflows, compliance posture, and scale.',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=85',
  },
  {
    title: 'Comprehensive Support',
    desc: 'Single-partner accountability from initial Strategic IT Audit and hardware procurement to 24/7 NOC monitoring.',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1600&q=85',
  },
  {
    title: 'Proven Results',
    desc: 'Over a decade of zero-downtime deployments across manufacturing, healthcare, fintech, and IT enterprises in India.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=85',
  },
]

export const EXECUTION_STAGES = [
  { title: 'Audit', desc: 'Forensic infrastructure & ISO 27001 security baseline assessment.' },
  { title: 'Architect', desc: 'Bespoke resilient topology & hardware/cloud specification.' },
  { title: 'Deploy', desc: 'Zero-downtime staging, migration, and perimeter hardening.' },
  { title: 'Monitor', desc: '24/7 proactive NOC/SOC telemetry & local metro SLA support.' },
]

export const HERITAGE_TIMELINE = [
  {
    year: '2015',
    title: 'Foundation in Chennai',
    desc: 'Established as a dedicated enterprise IT infrastructure & server engineering partner for South Indian industry.',
  },
  {
    year: '2018',
    title: 'Multi-City Expansion',
    desc: 'Launched dedicated regional engineering hubs in Hyderabad and Bangalore to deliver 4-hour on-site SLA coverage.',
  },
  {
    year: '2021',
    title: 'ISO 27001:2002 Certification',
    desc: 'Achieved full ISO 27001:2002 certification, formalizing our Information Security Management System and Strategic IT Audit practice.',
  },
  {
    year: '2026',
    title: 'The Digital Fortress Era',
    desc: 'Over a decade of continuous operations—defending hybrid cloud, zero-trust networks, and mission-critical data centers across India.',
  },
]

export const ISO_PROTOCOLS = [
  {
    title: 'Information Security Governance',
    desc: 'Strict access controls, least-privilege IAM, and documented change management across every client deployment.',
  },
  {
    title: 'Continuous Risk Minimization',
    desc: 'Scheduled vulnerability assessments, encrypted backup verification, and proactive patch compliance pipelines.',
  },
  {
    title: 'Incident Readiness & Continuity',
    desc: '24/7 telemetry alerting with deterministic RPO/RTO recovery playbooks ensuring uninterrupted business operations.',
  },
]

export const METRO_HUBS: MetroHub[] = [
  {
    id: 'chennai',
    city: 'Chennai',
    role: 'Headquarters & NOC',
    address: 'Tidel Park Corridor, Taramani, Chennai, Tamil Nadu 600113',
    phone: '+91 44 4812 9400',
    email: 'chennai@dragontechsolutions.in',
    supportHighlight: '24/7 Central NOC & Hardware Staging Lab',
    coords: '12.9896° N, 80.2484° E',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    role: 'Regional Engineering Hub',
    address: 'HITEC City, Madhapur, Hyderabad, Telangana 500081',
    phone: '+91 40 4918 7200',
    email: 'hyderabad@dragontechsolutions.in',
    supportHighlight: 'Enterprise Cloud & Pharma/IT Audit Desk',
    coords: '17.4435° N, 78.3772° E',
  },
  {
    id: 'bangalore',
    city: 'Bangalore',
    role: 'Cloud & Security Hub',
    address: 'Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103',
    phone: '+91 80 4719 6300',
    email: 'bangalore@dragontechsolutions.in',
    supportHighlight: 'Zero-Trust SOC & Rapid Field Engineering',
    coords: '12.9279° N, 77.6762° E',
  },
]

export const CLIENT_TESTIMONIAL = {
  quote:
    'Dragon TechSolutions re-architected our multi-city infrastructure and hardened our perimeter to ISO 27001 standards with zero unplanned downtime. Their in-house engineers operate with rare precision.',
  author: 'Raghavan Krishnan',
  title: 'VP of Information Technology — Precision Manufacturing Group (Chennai & Bangalore)',
}

export const MARQUEE_ITEMS = [
  'DRAGON TECHSOLUTIONS',
  'ISO 27001:2002 CERTIFIED',
  'CHENNAI • HYDERABAD • BANGALORE',
  'ENTERPRISE IT INFRASTRUCTURE',
  'HYBRID CLOUD ARCHITECTURE',
  'ZERO-TRUST CYBERSECURITY',
  'STRATEGIC IT AUDITS',
  '24/7 PROACTIVE NOC & SOC',
]
