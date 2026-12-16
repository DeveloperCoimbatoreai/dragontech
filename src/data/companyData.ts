export interface ServiceItem {
  id: string
  code: string
  title: string
  shortDesc: string
  fullDesc: string
  deliverables: string[]
  sla: string
  metric: string
  spanClass: string
  quadrantTarget: [number, number, number]
  cameraOffset: [number, number, number]
}

export interface ProductItem {
  id: 'servers' | 'network' | 'email' | 'endpoint'
  code: string
  category: string
  title: string
  tagline: string
  description: string
  specs: { label: string; value: string }[]
  highlights: string[]
}

export interface OfficeHub {
  id: 'chennai' | 'hyderabad' | 'bangalore'
  city: string
  tag: string
  address: string
  phone: string
  email: string
  hours: string
  coords: { x: number; y: number }
  latLng: string
}

export const COMPANY_INFO = {
  name: 'Dragon TechSolutions',
  legalName: 'Dragon TechSolutions Pvt. Ltd.',
  certification: 'ISO 27001:2002',
  experience: '10+ Years',
  copyright: '© 2026 Dragon TechSolutions Pvt. Ltd.',
  socials: {
    whatsapp: 'https://wa.me/914448129400',
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
  },
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'infrastructure',
    code: 'CORE INFRASTRUCTURE',
    title: 'IT Infrastructure Management',
    shortDesc:
      'End-to-end enterprise architecture, server virtualization, and 24/7 NOC telemetry engineered for zero-downtime continuity.',
    fullDesc:
      'We architect, deploy, and operate resilient on-premise and hyper-converged data centers. From bare-metal virtualization clusters to redundant storage fabrics, our in-house engineers maintain continuous availability.',
    deliverables: [
      'Hyper-converged & bare-metal datacenter architecture',
      'VMware, Hyper-V & KVM virtualization clusters',
      '24/7 automated NOC monitoring & failover orchestration',
      'Hardware lifecycle planning & capacity forecasting',
    ],
    sla: '99.98% Uptime SLA • 4-Hour On-Site Hardware Support',
    metric: '99.98% SLA',
    spanClass: 'lg:col-span-7',
    quadrantTarget: [-1.4, 0.9, 0.5],
    cameraOffset: [-2.4, 1.3, 4.4],
  },
  {
    id: 'cloud',
    code: 'CLOUD ARCHITECTURE',
    title: 'Cloud Services',
    shortDesc:
      'Public, private, and hybrid cloud migration, scalable landing zones, disaster recovery, and FinOps cost optimization.',
    fullDesc:
      'Accelerate enterprise agility without compromising governance. We design sovereign, hybrid, and multi-cloud architectures with automated disaster recovery, geo-replication, and disciplined cost controls.',
    deliverables: [
      'Zero-downtime public, private & hybrid cloud migrations',
      'Automated disaster recovery & geo-replication',
      'Zero-trust cloud landing zones & IAM governance',
      'Continuous FinOps workload rightsizing',
    ],
    sla: 'RPO < 15m • RTO < 30m Automated Failover',
    metric: '3.2x VELOCITY',
    spanClass: 'lg:col-span-5',
    quadrantTarget: [1.5, 1.1, 0.4],
    cameraOffset: [2.5, 1.5, 4.5],
  },
  {
    id: 'security',
    code: 'CYBER DEFENSE',
    title: 'Security Solutions',
    shortDesc:
      'ISO 27001:2002-aligned cybersecurity, data protection, perimeter defense, vulnerability assessments, and Strategic IT Audits.',
    fullDesc:
      'Built on our ISO 27001:2002 security foundation, we defend enterprise networks against ransomware, lateral intrusion, and compliance drift through forensic IT audits and continuous threat telemetry.',
    deliverables: [
      'Strategic IT Audits & ISO 27001:2002 gap remediation',
      'Vulnerability Assessment & Penetration Testing (VAPT)',
      'Zero-trust network segmentation & DLP enforcement',
      '24/7 SIEM telemetry & incident response playbooks',
    ],
    sla: 'Sub-15 Min Incident Triage • ISO 27001:2002 Aligned',
    metric: 'ZERO BREACH',
    spanClass: 'lg:col-span-5',
    quadrantTarget: [0.0, -1.2, 1.0],
    cameraOffset: [0.0, -1.4, 4.2],
  },
  {
    id: 'systems',
    code: 'SYSTEMS OPS',
    title: 'Systems Management',
    shortDesc:
      'Centralized endpoint & OS administration, automated patch compliance, performance tuning, and fleet operational efficiency.',
    fullDesc:
      'Eliminate configuration drift and manual maintenance bottlenecks. Our systems management practice automates OS hardening, patch rollouts, Active Directory governance, and endpoint health across multi-city offices.',
    deliverables: [
      'Centralized Windows, Linux & macOS fleet administration',
      'Automated OS hardening & zero-touch patch pipelines',
      'Active Directory, Entra ID & policy governance',
      'Proactive performance tuning & asset telemetry',
    ],
    sla: '< 15 Min Mean Time to Respond (MTTR)',
    metric: '<15m MTTR',
    spanClass: 'lg:col-span-4',
    quadrantTarget: [-1.6, -0.8, -0.5],
    cameraOffset: [-2.6, -1.1, 4.6],
  },
  {
    id: 'communications',
    code: 'UNIFIED COMMS',
    title: 'Unified Communications',
    shortDesc:
      'Enterprise VoIP, HD video conferencing, secure messaging, and integrated collaboration platforms unifying distributed teams.',
    fullDesc:
      'Connect headquarters, branch offices, and remote leadership with crystal-clear, encrypted communications. We engineer QoS-prioritized voice and video networks built for zero jitter.',
    deliverables: [
      'Enterprise VoIP, SIP trunking & IP-PBX architecture',
      'Boardroom AV & HD video conferencing ecosystems',
      'Encrypted enterprise messaging & collaboration suites',
      'QoS-prioritized multi-branch voice routing',
    ],
    sla: 'HD Voice QoS 99.9% • Multi-Branch Redundancy',
    metric: 'HD QoS 99.9%',
    spanClass: 'lg:col-span-3',
    quadrantTarget: [1.6, -0.7, -0.4],
    cameraOffset: [2.6, -0.9, 4.6],
  },
]

export const ENTERPRISE_PRODUCTS: ProductItem[] = [
  {
    id: 'servers',
    code: 'COMPUTE & SAN',
    category: 'Servers & Storage',
    title: 'Servers & Storage',
    tagline: 'Enterprise rack/tower servers, SAN/NAS storage arrays, and virtualization hardware.',
    description:
      'Engineered for mission-critical ERP, database, and virtualization workloads. Dual-redundant power, hot-swappable NVMe tiers, and hardware-level RAID fault tolerance.',
    specs: [
      { label: 'Form Factors', value: '1U / 2U / 4U Rack & Tower Clusters' },
      { label: 'Storage Tier', value: 'All-Flash NVMe, SAN & Hybrid NAS' },
      { label: 'Redundancy', value: 'N+1 PSU & Active-Active Controllers' },
      { label: 'Throughput', value: 'Up to 100GbE / 32G FC Fabric' },
    ],
    highlights: [
      'Pre-configured & burn-in tested by in-house engineers',
      'Seamless VMware, Nutanix & Red Hat certification',
      'On-site 4-hour SLA spare-part replacement across metro hubs',
    ],
  },
  {
    id: 'network',
    code: 'PERIMETER FABRIC',
    category: 'Network Appliances',
    title: 'Network Appliances',
    tagline: 'Enterprise firewalls, managed L2/L3 switches, SD-WAN routers, and wireless controllers.',
    description:
      'Deep-packet inspection at wire speed without latency bottlenecks. Hardware-accelerated IPSec VPNs, SD-WAN orchestration, and multi-gigabit L2/L3 core switching.',
    specs: [
      { label: 'Firewall Throughput', value: 'Up to 80 Gbps NGFW / IPS' },
      { label: 'Routing', value: 'BGP, OSPF & Multi-Link SD-WAN' },
      { label: 'Switching Fabric', value: '10G / 40G / 100G Managed L2/L3' },
      { label: 'Wireless', value: 'Enterprise Wi-Fi 6E/7 Controllers' },
    ],
    highlights: [
      'Active-Passive & Active-Active HA failover pairs',
      'Automated threat intelligence feed synchronization',
      'Centralized multi-branch policy orchestration',
    ],
  },
  {
    id: 'email',
    code: 'CORPORATE MESSAGING',
    category: 'Email Solutions',
    title: 'Email Solutions',
    tagline: 'Secure enterprise email hosting, anti-spam/anti-phishing gateways, and compliance archiving.',
    description:
      'Hardened enterprise email gateways with end-to-end S/MIME & TLS encryption, DMARC/DKIM enforcement, immutable compliance archiving, and anti-phishing sandboxing.',
    specs: [
      { label: 'Encryption', value: 'AES-256 At-Rest / TLS 1.3 In-Transit' },
      { label: 'Compliance', value: 'ISO 27001, GDPR & Immutable Archiving' },
      { label: 'Protection', value: 'Zero-Day Attachment Sandboxing' },
      { label: 'Deployment', value: 'On-Premise, Hybrid or Sovereign Cloud' },
    ],
    highlights: [
      '99.99% spam, BEC & spear-phishing interception',
      'Zero-downtime mailbox migration from legacy servers',
      'Granular DLP policies for outbound corporate data',
    ],
  },
  {
    id: 'endpoint',
    code: 'XDR DEFENSE',
    category: 'Antivirus & Endpoint',
    title: 'Antivirus & Endpoint Solutions',
    tagline: 'Next-gen endpoint protection, centralized threat consoles, and ransomware defense suites.',
    description:
      'Autonomous behavioral protection across workstations, servers, and mobile endpoints. Instant ransomware rollback, kernel-level telemetry, and centralized quarantine.',
    specs: [
      { label: 'Detection Engine', value: 'Behavioral EDR + Exploit Prevention' },
      { label: 'Response Time', value: 'Sub-Second Automated Isolation' },
      { label: 'Coverage', value: 'Windows, Linux, macOS & Server OS' },
      { label: 'Overhead', value: '<1.5% CPU Footprint' },
    ],
    highlights: [
      'Real-time ransomware encryption block & auto-rollback',
      'Unified single-pane fleet health & patch posture',
      'Direct integration with Dragon 24/7 SOC response',
    ],
  },
]

export const TRUST_METRICS = [
  { value: 10, suffix: '+', label: 'Years Experience', sub: 'Enterprise IT & Security' },
  { value: 27001, prefix: 'ISO ', suffix: ':2002', label: 'Certified Security', sub: 'Audited ISMS Governance', isStatic: true },
  { value: 3, suffix: '', label: 'Major Metro Hubs', sub: 'Chennai • Hyderabad • Bangalore' },
  { value: 99.9, suffix: '%', label: 'Uptime Commitment', sub: 'Mission-Critical SLA', decimals: 1 },
]

export const TRUST_PILLARS = [
  {
    title: 'Expert In-House Team',
    desc: 'Certified systems architects, cloud engineers, and security auditors—never outsourced, always accountable.',
  },
  {
    title: 'Custom Solutions',
    desc: 'Bespoke architectures built around your exact business workflows and compliance posture—not one-size-fits-all templates.',
  },
  {
    title: 'Comprehensive Support',
    desc: 'End-to-end accountability from initial strategic IT audit and hardware procurement to 24/7 proactive monitoring.',
  },
  {
    title: 'Proven Results',
    desc: 'Over a decade of multi-industry enterprise deployments across manufacturing, healthcare, fintech, and IT sectors in India.',
  },
]

export const ENGAGEMENT_WORKFLOW = [
  {
    step: '01',
    title: 'Strategic IT Audit',
    desc: 'Forensic assessment of existing servers, networks, cloud spend, and ISO 27001 security posture.',
  },
  {
    step: '02',
    title: 'Custom Architecture Design',
    desc: 'Deterministic topology blueprint tailored to your uptime SLAs, compliance mandates, and growth trajectory.',
  },
  {
    step: '03',
    title: 'Seamless Deployment',
    desc: 'Zero-downtime hardware staging, cloud migration, and security hardening executed by our in-house engineers.',
  },
  {
    step: '04',
    title: 'Continuous 24/7 Monitoring',
    desc: 'Proactive NOC/SOC telemetry, automated patching, and rapid on-site SLA response across metro hubs.',
  },
]

export const FEATURED_TESTIMONIAL = {
  quote:
    'Dragon TechSolutions re-architected our multi-plant ERP infrastructure and hardened our perimeter to ISO 27001 standards without a single minute of unplanned downtime. Their in-house engineering rigor is unmatched.',
  author: 'Raghavan Krishnan',
  role: 'VP of Information Technology, Precision Manufacturing Group (Chennai & Bangalore)',
}

export const OFFICE_HUBS: OfficeHub[] = [
  {
    id: 'chennai',
    city: 'Chennai',
    tag: 'HEADQUARTERS',
    address: 'Tidel Park Corridor, Taramani, Chennai, Tamil Nadu 600113',
    phone: '+91 44 4812 9400',
    email: 'chennai@dragontechsolutions.in',
    hours: 'Mon–Sat • 09:00 – 19:00 IST (24/7 NOC)',
    coords: { x: 58, y: 74 },
    latLng: '12.9896° N, 80.2484° E',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    tag: 'REGIONAL HUB',
    address: 'HITEC City, Madhapur, Hyderabad, Telangana 500081',
    phone: '+91 40 4918 7200',
    email: 'hyderabad@dragontechsolutions.in',
    hours: 'Mon–Sat • 09:00 – 19:00 IST (24/7 NOC)',
    coords: { x: 52, y: 55 },
    latLng: '17.4435° N, 78.3772° E',
  },
  {
    id: 'bangalore',
    city: 'Bangalore',
    tag: 'CLOUD & SOC HUB',
    address: 'Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103',
    phone: '+91 80 4719 6300',
    email: 'bangalore@dragontechsolutions.in',
    hours: 'Mon–Sat • 09:00 – 19:00 IST (24/7 NOC)',
    coords: { x: 46, y: 72 },
    latLng: '12.9279° N, 77.6762° E',
  },
]
