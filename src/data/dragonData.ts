export interface SubService {
  title: string
  description: string
  icon:
    | 'Briefcase'
    | 'Layers'
    | 'Cloud'
    | 'HardDrive'
    | 'Server'
    | 'Network'
    | 'Globe'
    | 'Lock'
    | 'ShieldAlert'
    | 'Shield'
    | 'Laptop'
    | 'MailCheck'
    | 'Database'
    | 'Eye'
    | 'Scale'
    | 'RefreshCw'
    | 'Gauge'
    | 'TrendingUp'
    | 'ArrowRightLeft'
    | 'Workflow'
    | 'Wrench'
    | 'Cpu'
    | 'Headphones'
    | 'Video'
    | 'Fish'
    | 'FileSearch'
    | 'Activity'
    | 'ShieldCheck'
    | 'GlobeLock'
    | 'UserCheck'
}

export interface ServiceDomain {
  id: string
  title: string
  tagline: string
  image: string
  services: SubService[]
}

export interface ServiceLayer {
  id: string
  title: string
  shortDesc: string
  fullDesc: string
  deliverables: string[]
  sla: string
  image: string
}

export interface ProductCatalogItem {
  name: string
  tag: string
  image: string
}

export interface ProductCategory {
  id: 'email' | 'servers' | 'network' | 'antivirus' | 'rental'
  title: string
  description: string
  heroImage: string
  items: ProductCatalogItem[]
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
  authorizedSubtitle: 'Authorized with Cisco & Commando Networks',
  phone: '+91 44-46054287',
  emails: ['enquiry@dragontechsolutions.com', 'Sales@dragontechsolutions.com'],
  copyright: '© 2026 Dragon TechSolutions Pvt. Ltd.',
  heroImage: '/images/hero-commando.png',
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
    phone: '+91 44-46054287',
    email: 'enquiry@dragontechsolutions.com',
    supportHighlight: '24/7 Central NOC & Hardware Staging Lab',
    coords: '12.9896° N, 80.2484° E',
  },
  {
    id: 'hyderabad',
    city: 'Hyderabad',
    role: 'Regional Engineering Hub',
    address: 'HITEC City, Madhapur, Hyderabad, Telangana 500081',
    phone: '+91 44-46054287',
    email: 'Sales@dragontechsolutions.com',
    supportHighlight: 'Enterprise Cloud & Pharma/IT Audit Desk',
    coords: '17.4435° N, 78.3772° E',
  },
  {
    id: 'bangalore',
    city: 'Bangalore',
    role: 'Cloud & Security Hub',
    address: 'Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103',
    phone: '+91 44-46054287',
    email: 'enquiry@dragontechsolutions.com',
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

export const SERVICE_DOMAINS: ServiceDomain[] = [
  {
    id: 'it-infrastructure',
    title: 'IT Infrastructure Management',
    tagline: 'End-to-end datacenter, virtualization, cloud, storage, and high-speed enterprise networking.',
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=2000&q=90',
    services: [
      {
        title: 'Outsource and Consulting',
        description:
          'We provide expert consulting and outsourcing services to streamline your IT infrastructure, ensuring seamless operations and cost-effective solutions.',
        icon: 'Briefcase',
      },
      {
        title: 'Virtualization Services',
        description:
          'Transform your IT environment with cutting-edge virtualization technologies that increase efficiency and reduce operational costs.',
        icon: 'Layers',
      },
      {
        title: 'Cloud Services',
        description:
          'Our cloud services offer scalable and secure solutions, allowing you to manage your business operations with maximum flexibility.',
        icon: 'Cloud',
      },
      {
        title: 'Storage Management',
        description:
          'Ensure your data is secure and accessible with our comprehensive storage management solutions, tailored to your business needs.',
        icon: 'HardDrive',
      },
      {
        title: 'Datacenter Services',
        description:
          'We design, implement, and manage data centers that optimize performance, reduce costs, and ensure high availability for your critical applications.',
        icon: 'Server',
      },
      {
        title: 'Networking',
        description:
          'Our networking solutions are built to ensure high-speed connectivity, security, and optimal performance across your organization.',
        icon: 'Network',
      },
      {
        title: 'Hosting Services',
        description:
          'We provide reliable and scalable hosting services that ensure uptime, security, and the flexibility to scale with your business.',
        icon: 'Globe',
      },
    ],
  },
  {
    id: 'security-architecture',
    title: 'Infrastructure Security Architecture',
    tagline: 'Multi-layered zero-trust controls, UTM defense, endpoint protection, and continuous risk governance.',
    image: '/images/service-security.jpg',
    services: [
      {
        title: 'Application & Information Security Controls',
        description:
          'We implement robust security measures to safeguard your applications and sensitive data against unauthorized access and attacks.',
        icon: 'Lock',
      },
      {
        title: 'Unified Threat Management',
        description:
          'A unified approach to protect your infrastructure from diverse threats through integrated solutions that enhance overall security.',
        icon: 'ShieldAlert',
      },
      {
        title: 'Network Security',
        description:
          'Ensure the protection of your network with comprehensive security solutions designed to detect, prevent, and respond to malicious threats.',
        icon: 'Shield',
      },
      {
        title: 'Endpoint Protection',
        description:
          'Protect all endpoints in your network from potential cyber threats, ensuring secure devices and user access across your organization.',
        icon: 'Laptop',
      },
      {
        title: 'Email & Web Security',
        description:
          'We provide advanced security for email and web traffic, preventing phishing, malware, and other cyberattacks.',
        icon: 'MailCheck',
      },
      {
        title: 'Data Protection',
        description:
          'We implement stringent data protection policies to ensure compliance with regulations and safeguard critical business data.',
        icon: 'Database',
      },
      {
        title: 'Surveillance',
        description:
          'Continuous monitoring of your IT environment to identify and mitigate potential security threats.',
        icon: 'Eye',
      },
      {
        title: 'Risk Management',
        description:
          'Our risk management solutions help you assess and mitigate risks, ensuring the protection of your IT infrastructure and business assets.',
        icon: 'Scale',
      },
    ],
  },
  {
    id: 'systems-management',
    title: 'Systems Management Services',
    tagline: 'Full system life-cycle governance, optimization, zero-disruption migrations, and patch automation.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2000&q=90',
    services: [
      {
        title: 'System Life-cycle Management',
        description:
          'Manage your IT systems throughout their entire life-cycle, from planning and installation to decommissioning.',
        icon: 'RefreshCw',
      },
      {
        title: 'System Optimization',
        description:
          'Maximize the performance of your IT systems through continuous optimization and fine-tuning for peak efficiency.',
        icon: 'Gauge',
      },
      {
        title: 'Capacity and Performance Planning',
        description:
          'Plan for future growth by ensuring your IT infrastructure can handle increased demands and performance requirements.',
        icon: 'TrendingUp',
      },
      {
        title: 'Migration Services',
        description:
          'We assist in migrating your IT systems, data, and applications to newer platforms with minimal disruption.',
        icon: 'ArrowRightLeft',
      },
      {
        title: 'Automation',
        description:
          'Automate routine IT processes and tasks to improve efficiency, reduce human error, and streamline operations.',
        icon: 'Workflow',
      },
      {
        title: 'Patch Management and Deployment',
        description:
          'Ensure your systems are up-to-date and secure with regular patch management and timely deployment.',
        icon: 'Wrench',
      },
      {
        title: 'Hardware Management',
        description:
          'We provide comprehensive hardware management solutions, from procurement to maintenance and disposal.',
        icon: 'Cpu',
      },
    ],
  },
  {
    id: 'communications-architecture',
    title: 'Communications Architecture',
    tagline: 'Enterprise call center infrastructure and high-definition video conferencing ecosystems.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=90',
    services: [
      {
        title: 'Call Center Solutions',
        description:
          'We offer advanced call center solutions to improve customer interactions and streamline support processes.',
        icon: 'Headphones',
      },
      {
        title: 'Video Conference Solutions',
        description:
          'Our video conferencing solutions enable seamless communication, collaboration, and engagement across teams and locations.',
        icon: 'Video',
      },
    ],
  },
  {
    id: 'security-operations',
    title: 'IT Security Operations',
    tagline: 'Proactive VA/PT audits, simulated phishing defense, SIEM event management, and system hardening.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=90',
    services: [
      {
        title: 'Phishing Email Rollout',
        description:
          "We conduct simulated phishing attacks to raise awareness and improve your organization's defenses against phishing threats.",
        icon: 'Fish',
      },
      {
        title: 'VA/PT Assessment and Audit',
        description:
          'We perform Vulnerability Assessment and Penetration Testing (VA/PT) to identify and mitigate potential security vulnerabilities.',
        icon: 'FileSearch',
      },
      {
        title: 'Security Event Management',
        description:
          'Our event management solutions help you track, analyze, and respond to security incidents in real-time.',
        icon: 'Activity',
      },
      {
        title: 'System Hardening',
        description:
          'We strengthen your IT systems by applying security patches and best practices to reduce vulnerabilities and mitigate potential risks.',
        icon: 'ShieldCheck',
      },
      {
        title: 'Web Security',
        description:
          'We provide robust web security measures to protect your websites and online applications from cyber threats.',
        icon: 'GlobeLock',
      },
      {
        title: 'User Life-Cycle Management',
        description:
          'Our user life-cycle management solutions ensure secure user access throughout their employment, from onboarding to offboarding.',
        icon: 'UserCheck',
      },
    ],
  },
]

export const PRODUCT_CATALOG: ProductCategory[] = [
  {
    id: 'email',
    title: 'Email Solutions',
    description:
      'Explore our professional email solutions to enhance communication and productivity for your organization.',
    heroImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=2000&q=90',
    items: [
      {
        name: 'Google Suite',
        tag: 'Cloud Collaboration & Mail',
        image: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'MS Office 365',
        tag: 'Enterprise Productivity Suite',
        image: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&w=1400&q=85',
      },
    ],
  },
  {
    id: 'servers',
    title: 'Servers and Storage',
    description:
      "Discover reliable servers and storage solutions from top brands to meet your organization's IT infrastructure needs.",
    heroImage: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=2000&q=90',
    items: [
      {
        name: 'Dell',
        tag: 'PowerEdge & PowerStore',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'HP',
        tag: 'HPE ProLiant & Nimble SAN',
        image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Lenovo',
        tag: 'ThinkSystem & ThinkAgile',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=85',
      },
    ],
  },
  {
    id: 'network',
    title: 'Network Appliances',
    description:
      'Secure your network with advanced appliances from industry-leading brands, ensuring optimal performance and protection.',
    heroImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=2000&q=90',
    items: [
      {
        name: 'SonicWall',
        tag: 'Next-Gen Firewall & UTM',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Fortinet',
        tag: 'FortiGate & Security Fabric',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=85',
      },
    ],
  },
  {
    id: 'antivirus',
    title: 'Antivirus Solutions',
    description:
      'Protect your devices and data from cyber threats with robust antivirus solutions from trusted brands.',
    heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=2000&q=90',
    items: [
      {
        name: 'Seqrite',
        tag: 'Enterprise Endpoint Security',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Bitdefender',
        tag: 'GravityZone XDR Defense',
        image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1400&q=85',
      },
      {
        name: 'Symantec',
        tag: 'Endpoint Protection Suite',
        image: '/images/service-security.jpg',
      },
    ],
  },
  {
    id: 'rental',
    title: 'Rental',
    description:
      'From servers to tablets, we offer rental solutions tailored to your operational demands.',
    heroImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2000&q=90',
    items: [
      {
        name: 'Servers',
        tag: 'Rack & Tower Compute',
        image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Storages',
        tag: 'SAN / NAS Arrays',
        image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Desktops & Workstations',
        tag: 'CAD & Enterprise Towers',
        image: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Laptops',
        tag: 'Business Fleet Notebooks',
        image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Switches',
        tag: 'Managed L2/L3 PoE',
        image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Gaming PCs',
        tag: 'High-GPU Render Rigs',
        image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Access Points',
        tag: 'Enterprise Wi-Fi 6/6E',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Firewalls',
        tag: 'Next-Gen Perimeter UTM',
        image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Routers',
        tag: 'Core & Branch SD-WAN',
        image: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'Android Tablets',
        tag: 'Field & Kiosk Mobility',
        image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=1200&q=85',
      },
      {
        name: 'All Apple Products',
        tag: 'MacBook, iMac, iPad & Studio',
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85',
      },
    ],
  },
]

export const COMMANDO_GALLERY = [
  {
    id: 'switches',
    category: 'Switches',
    title: 'Commando Managed & PoE Switches',
    desc: 'L2/L3 enterprise fiber & gigabit switching hardware engineered for zero-bottleneck campus backbones.',
    image: '/images/commando/switches/switches-1.png',
  },
  {
    id: 'wireless',
    category: 'Wireless',
    title: 'Commando Enterprise Wireless APs',
    desc: 'High-density indoor & outdoor Wi-Fi 6 access points with centralized cloud/controller orchestration.',
    image: '/images/commando/wireless/wireless-1.png',
  },
  {
    id: 'routers',
    category: 'Routers',
    title: 'Commando Enterprise Routers',
    desc: 'Multi-WAN SD-WAN & VPN routing appliances built for deterministic multi-branch connectivity.',
    image: '/images/hero-commando.png',
  },
  {
    id: 'gateways',
    category: 'Gateways',
    title: 'Commando Security Gateways',
    desc: 'Unified threat management, captive portal, and hardware-accelerated firewall gateways.',
    image: '/images/commando/gateways/gateways-1.png',
  },
  {
    id: 'accessories',
    category: 'Accessories',
    title: 'Commando SFP+ Modules & Accessories',
    desc: 'Optical transceivers, PoE injectors, rack-mount kits, and structured fiber connectivity accessories.',
    image: '/images/commando/accessories/accessories-1.png',
  },
]
