export interface ServiceItem {
  id: string
  code: string
  title: string
  shortDesc: string
  details: string[]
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

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'infrastructure',
    code: 'CORE INFRASTRUCTURE',
    title: 'IT Infrastructure Management',
    shortDesc:
      'End-to-end enterprise architecture, server virtualization, and 24/7 NOC telemetry engineered for zero-downtime continuity.',
    details: [
      'Hyper-converged & bare-metal datacenter architecture',
      'VMware, Hyper-V & KVM virtualization clusters',
      '24/7 automated NOC monitoring & failover orchestration',
    ],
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
      'Hybrid and multi-cloud migration, zero-trust landing zones, and FinOps cost optimization built for elastic enterprise scale.',
    details: [
      'Zero-downtime hybrid & private cloud migrations',
      'Automated disaster recovery & geo-replication',
      'Continuous workload rightsizing & governance',
    ],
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
      'ISO 27001:2002-aligned data protection, perimeter defense, SIEM telemetry, and strategic IT security audits.',
    details: [
      'Comprehensive VAPT & ISO 27001 compliance audits',
      'Zero-trust network segmentation & DLP enforcement',
      '24/7 threat hunting & incident response playbooks',
    ],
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
      'Proactive OS & server lifecycle governance, automated patch compliance, and deep operational efficiency across fleets.',
    details: [
      'Automated OS hardening & zero-touch patch pipelines',
      'Active Directory, IAM & fleet configuration control',
      'Predictive capacity planning & hardware lifecycle',
    ],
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
      'Encrypted enterprise voice, HD video conferencing, and resilient collaborative workflows unifying distributed teams.',
    details: [
      'Enterprise VoIP, SIP trunking & IP-PBX architecture',
      'Boardroom AV & encrypted video collaboration suites',
      'QoS-prioritized multi-branch voice routing',
    ],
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
    category: 'Compute Infrastructure',
    title: 'Servers & Storage',
    tagline: 'High-availability enterprise compute and scalable NVMe storage arrays.',
    description:
      'Engineered for mission-critical ERP, database, and virtualization workloads. Dual-redundant power, hot-swappable NVMe tiers, and hardware-level RAID fault tolerance.',
    specs: [
      { label: 'Architecture', value: '2U / 4U Rack & Blade Clusters' },
      { label: 'Storage Tier', value: 'All-Flash NVMe / Hybrid SAN' },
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
    category: 'Network Defense',
    title: 'Network Appliances',
    tagline: 'Next-gen firewalls, core routers, and high-throughput switching hardware.',
    description:
      'Deep-packet inspection at wire speed without latency bottlenecks. Hardware-accelerated IPSec VPNs, SD-WAN orchestration, and multi-gigabit L3 core switching.',
    specs: [
      { label: 'Firewall Throughput', value: 'Up to 80 Gbps NGFW / IPS' },
      { label: 'Routing', value: 'BGP, OSPF & Multi-Link SD-WAN' },
      { label: 'Switching Fabric', value: '10G / 40G / 100G Non-Blocking' },
      { label: 'Inspection', value: 'TLS 1.3 Deep Packet & Zero-Trust' },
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
    category: 'Corporate Messaging',
    title: 'Email Solutions',
    tagline: 'Encrypted, compliance-ready corporate mailing architectures.',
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
    category: 'Endpoint Security',
    title: 'Antivirus & Endpoint Solutions',
    tagline: 'Real-time threat detection, EDR/XDR, and zero-day defense systems.',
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
    code: '01',
    title: 'Expert In-House Team',
    desc: 'Certified systems architects, cloud engineers, and security auditors—never outsourced, always accountable.',
  },
  {
    code: '02',
    title: 'Tailored Custom Solutions',
    desc: 'Every topology is architected from first principles around your compliance posture, workload profile, and growth curve.',
  },
  {
    code: '03',
    title: 'End-to-End Comprehensive Support',
    desc: 'From initial infrastructure audit and hardware procurement to 24/7 monitoring and lifecycle maintenance.',
  },
  {
    code: '04',
    title: 'Proven Industry Track Record',
    desc: 'Over a decade defending manufacturing, healthcare, fintech, and IT enterprises across South India.',
  },
]

export const OFFICE_HUBS = [
  {
    city: 'Chennai',
    tag: 'HEADQUARTERS',
    address: 'Tidel Park Corridor, Taramani, Chennai, Tamil Nadu 600113',
    phone: '+91 44 4812 9400',
    email: 'chennai@dragontechsolutions.in',
  },
  {
    city: 'Hyderabad',
    tag: 'REGIONAL HUB',
    address: 'HITEC City, Madhapur, Hyderabad, Telangana 500081',
    phone: '+91 40 4918 7200',
    email: 'hyderabad@dragontechsolutions.in',
  },
  {
    city: 'Bangalore',
    tag: 'CLOUD & SOC HUB',
    address: 'Outer Ring Road, Bellandur, Bengaluru, Karnataka 560103',
    phone: '+91 80 4719 6300',
    email: 'bangalore@dragontechsolutions.in',
  },
]
