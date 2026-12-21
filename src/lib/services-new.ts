import type { ServiceData } from "./services";

/**
 * Services added in the enterprise redesign (owner decision 2026-12-21: all of
 * these are delivered by BlockSecBrain). Content rules:
 * - describe scope and method only; no client names, counts or statistics;
 * - standards are "aligned with", never "certified to" - BlockSecBrain does
 *   not issue certificates or conformity assessments;
 * - commercial statements must match the existing site (retesting is a
 *   separate, discounted engagement agreed in writing during scoping).
 */
export const NEW_SERVICES: ServiceData[] = [
  // ---------------------------------------------------------------- API
  {
    slug: "api-security-assessment",
    index: "S / 07",
    tag: "OWASP API Top 10 · REST · GraphQL",
    title: "API Security Assessment",
    navLabel: "API Security Assessment",
    group: "services",
    layout: "application",
    shortDesc:
      "Manual testing of REST, GraphQL and gRPC APIs for broken object and function-level authorisation, authentication weaknesses, data exposure and abuse of business flows.",
    heroDesc:
      "APIs carry the data and the business logic behind every web and mobile product. We test them directly - not only through the user interface - to find authorisation, authentication and business-flow weaknesses that an attacker can reach with a valid account or none at all.",
    metaDesc:
      "API penetration testing for REST, GraphQL and gRPC: authorisation, authentication, data exposure and business-flow abuse, aligned with the OWASP API Top 10.",
    bullets: [
      "Authorisation tested object by object",
      "Every finding reproduced with request evidence",
      "Retest of remediated issues available",
    ],
    challenges: [
      {
        title: "Authorisation checks drift as endpoints multiply",
        desc: "New endpoints and versions are added faster than access-control rules are reviewed, so one missing ownership check can expose another customer's records.",
      },
      {
        title: "Scanners cannot judge business intent",
        desc: "Automated tools see valid responses. They cannot tell that a refund, discount or approval was granted to a user who should never have received it.",
      },
      {
        title: "Undocumented and legacy endpoints stay reachable",
        desc: "Old versions, debug routes and partner integrations often remain live after the documentation and the front end have moved on.",
      },
    ],
    scope: [
      { area: "Specification & inventory", detail: "OpenAPI/Swagger, GraphQL schema, Postman collections; comparison of documented and observed endpoints." },
      { area: "Authentication", detail: "OAuth 2.0 / OIDC flows, JWT handling, API keys, session and token lifetime, mTLS where used." },
      { area: "Authorisation", detail: "Object-level (BOLA), property-level and function-level access control across roles and tenants." },
      { area: "Input & data handling", detail: "Injection, mass assignment, excessive data exposure, file upload and server-side request forgery." },
      { area: "Resource & flow abuse", detail: "Rate limiting, pagination and query-cost limits, and abuse of sensitive business flows." },
      { area: "Configuration", detail: "CORS, error handling, transport security, versioning and third-party API consumption." },
    ],
    focusAreas: [
      "Object, property & function-level authorisation",
      "Authentication & token lifecycle",
      "Business-flow abuse & resource consumption",
      "Inventory, versioning & third-party API use",
    ],
    provePoints: [
      "Read or change another user's or tenant's objects by changing an identifier?",
      "Call administrative functions from a standard role?",
      "Set properties the client is never meant to control?",
      "Automate a sensitive business flow beyond its intended limits?",
      "Reach internal systems through a server-side request?",
    ],
    methodology: [
      { num: "01", title: "Inventory & Specification Review", desc: "Map documented and observed endpoints, roles and data objects." },
      { num: "02", title: "Authentication Testing", desc: "Token issuance, validation, expiry and revocation." },
      { num: "03", title: "Authorisation Matrix Testing", desc: "Each endpoint exercised per role and tenant to confirm ownership checks." },
      { num: "04", title: "Business-Flow & Injection Testing", desc: "Manual abuse of workflows, inputs and server-side requests." },
      { num: "05", title: "Reporting & Retest", desc: "Request/response evidence, fixes per endpoint, and verification retest." },
    ],
    coverage: [
      { category: "API Styles", items: ["REST", "GraphQL", "gRPC", "SOAP", "WebSockets"] },
      { category: "Identity", items: ["OAuth 2.0", "OIDC", "JWT", "API keys", "mTLS"] },
      { category: "Gateways & Platforms", items: ["API gateways", "Service meshes", "Serverless functions"] },
    ],
    standards: [
      "OWASP API Security Top 10 (2023)",
      "OWASP ASVS",
      "NIST SP 800-53 Rev. 5",
      "ISO/IEC 27001:2022",
    ],
    prerequisites: [
      "API specification or collection for the in-scope endpoints",
      "Test accounts for each role, ideally in two separate tenants",
      "A stable test or staging environment with representative data",
      "Named technical contact and agreed testing window",
      "Rate-limit or WAF allow-listing where testing would otherwise be blocked",
    ],
    faqs: [
      {
        q: "Do we need to provide API documentation?",
        a: "It is strongly recommended. A specification or collection lets us cover every endpoint deliberately. Without one, we build an inventory from traffic and client code, which takes longer and may miss endpoints the clients never call.",
      },
      {
        q: "Is API testing different from a web application test?",
        a: "Web application testing includes the APIs that the front end uses. A dedicated API assessment goes further: it covers every documented endpoint, every role and tenant combination, and integrations that no user interface exposes.",
      },
      {
        q: "Can you test production APIs?",
        a: "We prefer a staging environment with production-like data. If production is the only option, we agree safe limits in the rules of engagement - for example read-only tests, throttled requests and dedicated test accounts.",
      },
    ],
    related: ["web-application-security", "mobile-application-security", "security-architecture-review"],
  },

  // ---------------------------------------------------------------- OT
  {
    slug: "ot-industrial-cybersecurity",
    index: "S / 08",
    tag: "ICS · SCADA · IEC 62443-3-3",
    title: "OT and Industrial Cybersecurity",
    navLabel: "OT & Industrial Cybersecurity",
    group: "services",
    layout: "device",
    shortDesc:
      "Operations-safe security assessment of industrial control systems: network segmentation, remote access, controllers, HMIs and engineering workstations, aligned with IEC 62443.",
    heroDesc:
      "Industrial environments cannot be tested like office networks. We assess control systems with a passive-first, operations-safe approach, agreed with your control engineers, to show where an attacker could move from IT or remote access towards the processes you run.",
    metaDesc:
      "OT and ICS security assessment: passive-first testing of segmentation, remote access, PLCs, HMIs and engineering workstations, aligned with IEC 62443.",
    bullets: [
      "Passive-first, operations-safe testing",
      "Zones and conduits reviewed against IEC 62443",
      "Findings prioritised by process impact",
    ],
    challenges: [
      {
        title: "IT and OT networks are more connected than diagrams show",
        desc: "Remote maintenance, historians, cloud connectors and dual-homed hosts create paths between the corporate network and the plant floor.",
      },
      {
        title: "Availability limits what can be tested",
        desc: "Active scanning can disrupt fragile controllers, so many plants have never had their real exposure validated.",
      },
      {
        title: "Legacy systems cannot always be patched",
        desc: "Controllers and HMIs often run for many years. Compensating controls such as segmentation and monitoring have to carry the risk.",
      },
    ],
    scope: [
      { area: "Architecture & zoning", detail: "Purdue-level mapping, zones and conduits, IT/OT boundary and DMZ design." },
      { area: "Remote access", detail: "Vendor and engineer access paths, jump hosts, VPNs and remote desktop tools." },
      { area: "Industrial protocols", detail: "Passive analysis of Modbus, DNP3, S7, EtherNet/IP, PROFINET and OPC UA traffic." },
      { area: "Endpoints", detail: "Configuration review of engineering workstations, HMIs, historians and servers." },
      { area: "Controllers", detail: "PLC and RTU exposure and configuration, tested actively only in staging or agreed windows." },
      { area: "Monitoring & recovery", detail: "Logging, detection coverage, backups and restoration of controller logic." },
    ],
    focusAreas: [
      "IT/OT segmentation & conduit validation",
      "Remote and third-party access paths",
      "Industrial protocol exposure",
      "Controller, HMI & workstation hardening",
    ],
    provePoints: [
      "Reach the control network from the corporate network or a remote-access path?",
      "Send commands to a controller from a position that should not allow it?",
      "Reuse credentials from engineering workstations across zones?",
      "Change controller logic or setpoints without detection?",
    ],
    methodology: [
      { num: "01", title: "Safety & Rules of Engagement", desc: "Agree test limits, maintenance windows and stop conditions with operations." },
      { num: "02", title: "Passive Discovery", desc: "Asset and traffic analysis from network captures and documentation." },
      { num: "03", title: "Architecture & Access Review", desc: "Zones, conduits, firewalls and remote-access paths against IEC 62443-3-2." },
      { num: "04", title: "Controlled Active Testing", desc: "Targeted tests in staging, on spares or in agreed windows only." },
      { num: "05", title: "Risk Reporting", desc: "Findings ranked by process impact, with compensating controls for unpatchable systems." },
    ],
    coverage: [
      { category: "Protocols", items: ["Modbus", "DNP3", "S7", "EtherNet/IP", "PROFINET", "OPC UA"] },
      { category: "Systems", items: ["PLC / RTU", "HMI", "SCADA servers", "Historians", "Engineering workstations"] },
      { category: "Access", items: ["Jump hosts", "VPN", "Vendor remote access", "Cloud connectors"] },
    ],
    standards: [
      "IEC 62443-2-1, 3-2 & 3-3",
      "NIST SP 800-82 Rev. 3",
      "MITRE ATT&CK for ICS",
      "ISO/IEC 27001:2022",
    ],
    prerequisites: [
      "Network diagrams and asset lists for the in-scope zones",
      "A named control engineer available during testing",
      "Agreed maintenance windows or a staging environment for any active testing",
      "Network capture points (SPAN or TAP) for passive analysis",
      "Change-control approval according to your site procedures",
    ],
    faqs: [
      {
        q: "Will testing affect production?",
        a: "The assessment is passive first. Active tests are run only on staging systems, spare equipment or in agreed maintenance windows, with stop conditions defined in advance with your operations team.",
      },
      {
        q: "How is this different from the IoT / OT Security service?",
        a: "IoT / OT Security focuses on devices and products - firmware, hardware interfaces and protocols. This service focuses on an operating site: the network, the access paths and the systems that run an industrial process.",
      },
      {
        q: "Does this certify our site to IEC 62443?",
        a: "No. We assess your environment against IEC 62443 requirements and report the gaps. Formal certification is issued by accredited certification bodies.",
      },
    ],
    related: ["iec-62443-security-assessment", "iot-ot-security", "firewall-infrastructure-security"],
  },

  // ---------------------------------------------------------------- Firmware
  {
    slug: "firmware-security-assessment",
    index: "S / 09",
    tag: "Binary analysis · Secure boot · OTA",
    title: "Firmware Security Assessment",
    navLabel: "Firmware Security Assessment",
    group: "services",
    layout: "device",
    shortDesc:
      "Firmware extraction and analysis covering the boot chain, update mechanism, embedded secrets, binary hardening and third-party components in embedded and IoT devices.",
    heroDesc:
      "Firmware decides what a device trusts. We extract and analyse it to find embedded secrets, weak update and boot mechanisms, outdated components and memory-safety issues - the weaknesses that let an attacker take persistent control of a product.",
    metaDesc:
      "Firmware security assessment: extraction, boot chain and secure boot, OTA update signing, embedded secrets, binary hardening and SBOM review.",
    bullets: [
      "Boot chain and update path reviewed end to end",
      "Embedded secrets and keys identified",
      "Component inventory to support your SBOM",
    ],
    challenges: [
      {
        title: "Secrets shipped in every unit",
        desc: "Hard-coded credentials, private keys and API tokens in a firmware image are shared by every device that runs it.",
      },
      {
        title: "Updates are an attack path",
        desc: "An update mechanism without signature verification, rollback protection or a secure channel lets an attacker install their own code.",
      },
      {
        title: "Third-party components age quickly",
        desc: "Bootloaders, kernels and open-source libraries carry known vulnerabilities that are hard to see without a component inventory.",
      },
    ],
    scope: [
      { area: "Acquisition", detail: "Vendor images, update packages, or extraction from flash where only hardware is available." },
      { area: "Boot chain", detail: "Bootloader configuration, secure boot, chain of trust and debug settings." },
      { area: "Update mechanism", detail: "Signing, verification, rollback protection and transport security of updates." },
      { area: "File system & secrets", detail: "Credentials, keys, certificates, configuration and exposed services." },
      { area: "Binaries", detail: "Memory-safety issues, unsafe functions and exploit mitigations (NX, ASLR, stack protection)." },
      { area: "Components", detail: "Third-party and open-source inventory with known-vulnerability review." },
    ],
    focusAreas: [
      "Boot chain & secure boot configuration",
      "Firmware update signing & rollback protection",
      "Embedded secrets & cryptographic material",
      "Binary hardening & third-party components",
    ],
    provePoints: [
      "Recover credentials or keys that work on other units?",
      "Install modified firmware through the update path?",
      "Bypass or downgrade secure boot?",
      "Exploit a memory-safety flaw in an exposed service?",
    ],
    methodology: [
      { num: "01", title: "Acquisition & Unpacking", desc: "Obtain and unpack images; identify architecture, OS and file systems." },
      { num: "02", title: "Static Analysis", desc: "Review configuration, secrets, binaries and components." },
      { num: "03", title: "Emulation & Dynamic Testing", desc: "Run services in emulation or on device to confirm behaviour." },
      { num: "04", title: "Boot & Update Testing", desc: "Attempt bypass of signature, rollback and boot protections." },
      { num: "05", title: "Reporting & Retest", desc: "Evidenced findings, component inventory and verification retest." },
    ],
    coverage: [
      { category: "Platforms", items: ["Embedded Linux", "RTOS", "Bare metal", "Android-based devices"] },
      { category: "Architectures", items: ["ARM", "MIPS", "RISC-V", "x86"] },
      { category: "Tooling", items: ["Ghidra", "IDA Pro", "Binwalk", "Emulation"] },
    ],
    standards: [
      "OWASP Firmware Security Testing Methodology",
      "OWASP IoT Top 10",
      "ETSI EN 303 645",
      "IEC 62443-4-2",
      "EU Cyber Resilience Act, Annex I",
    ],
    prerequisites: [
      "Firmware images and update packages, or devices for extraction",
      "Hardware revision and build information for each image",
      "Any available design notes on boot and update architecture",
      "Two or more devices where destructive extraction may be needed",
    ],
    faqs: [
      {
        q: "Can you test without source code?",
        a: "Yes. Firmware assessments are normally performed on the compiled image. Source code or build details can be added to speed up analysis and confirm root causes.",
      },
      {
        q: "Do you need physical devices?",
        a: "Not if you can provide the firmware images. Devices are needed when images are not available, or when boot and update behaviour must be tested on real hardware.",
      },
      {
        q: "Does this help with the Cyber Resilience Act?",
        a: "Yes. The component inventory, secure-update review and vulnerability findings map to CRA essential requirements. Conformity assessment itself is a separate step that we do not perform.",
      },
    ],
    related: ["hardware-security-assessment", "iot-ot-security", "cyber-resilience-act-readiness"],
  },

  // ---------------------------------------------------------------- Hardware
  {
    slug: "hardware-security-assessment",
    index: "S / 10",
    tag: "JTAG · UART · Flash · Tamper",
    title: "Hardware Security Assessment",
    navLabel: "Hardware Security Assessment",
    group: "services",
    layout: "device",
    shortDesc:
      "Board-level security testing of connected devices: debug interfaces, on-board storage, inter-chip buses, boot configuration and physical tamper resistance.",
    heroDesc:
      "Physical access changes the threat model. We examine the device itself - debug ports, memory chips, buses and enclosure - to show what an attacker with a unit on the bench can extract or change, and how that affects every device in the field.",
    metaDesc:
      "Hardware security assessment: JTAG/SWD and UART debug interfaces, flash extraction, bus analysis, secure element use and tamper resistance.",
    bullets: [
      "Debug interfaces located and tested",
      "Storage and bus data extraction attempted",
      "Fleet-wide impact of each finding explained",
    ],
    challenges: [
      {
        title: "Debug access left open in production",
        desc: "JTAG, SWD and serial consoles that were needed during development often remain enabled on shipped units.",
      },
      {
        title: "Data at rest is not protected",
        desc: "External flash and EEPROM can be read directly, exposing firmware, keys and user data if they are not encrypted.",
      },
      {
        title: "One device can compromise the fleet",
        desc: "Secrets recovered from a single unit are often valid for every device or for the backend service.",
      },
    ],
    scope: [
      { area: "Board review", detail: "Component identification, test points and attack-surface mapping." },
      { area: "Debug interfaces", detail: "JTAG, SWD and UART discovery, access and lock-state verification." },
      { area: "Storage", detail: "Reading of external flash and EEPROM; encryption of data at rest." },
      { area: "Buses", detail: "SPI, I²C and other inter-chip traffic captured and analysed." },
      { area: "Boot & key storage", detail: "Boot configuration, readout protection and secure element or TPM usage." },
      { area: "Physical protection", detail: "Enclosure, tamper detection and response where specified." },
    ],
    focusAreas: [
      "Debug interface exposure & lock state",
      "Flash and EEPROM data extraction",
      "Inter-chip bus analysis",
      "Key storage & tamper resistance",
    ],
    provePoints: [
      "Gain a shell or debugger access through an on-board interface?",
      "Read firmware, keys or user data from memory chips?",
      "Capture secrets passed between chips?",
      "Use what one unit reveals to attack other units or the backend?",
    ],
    methodology: [
      { num: "01", title: "Teardown & Board Mapping", desc: "Identify components, test points and interfaces." },
      { num: "02", title: "Interface Discovery", desc: "Locate and test debug and serial interfaces." },
      { num: "03", title: "Storage & Bus Analysis", desc: "Extract memory contents and capture bus traffic." },
      { num: "04", title: "Key & Boot Protection Testing", desc: "Verify readout protection, secure boot and key storage." },
      { num: "05", title: "Reporting & Retest", desc: "Evidence with photos and captures, fixes, and verification retest." },
    ],
    coverage: [
      { category: "Interfaces", items: ["JTAG", "SWD", "UART", "USB"] },
      { category: "Storage & Buses", items: ["SPI flash", "eMMC", "EEPROM", "I²C", "SPI"] },
      { category: "Tooling", items: ["JTAGulator", "Logic analysis", "Flash programmers"] },
    ],
    standards: [
      "OWASP IoT Top 10",
      "ETSI EN 303 645",
      "IEC 62443-4-2",
      "EU Cyber Resilience Act, Annex I",
    ],
    prerequisites: [
      "At least two production-representative units (testing can be destructive)",
      "Schematics or board documentation, if available",
      "Firmware version and hardware revision of the samples",
      "Agreement on whether samples are returned",
    ],
    faqs: [
      {
        q: "Will the devices be damaged?",
        a: "Some techniques, such as removing a memory chip, are destructive. We agree in advance which units may be modified and whether they are returned.",
      },
      {
        q: "Is hardware testing useful if our firmware is already reviewed?",
        a: "Yes. Hardware testing shows whether the protections the firmware relies on - locked debug ports, readout protection and key storage - actually hold on the production board.",
      },
      {
        q: "Do you need schematics?",
        a: "No, but they shorten the board-mapping phase and let more of the engagement time go to testing.",
      },
    ],
    related: ["firmware-security-assessment", "iot-ot-security", "secure-product-development"],
  },

  // ---------------------------------------------------------------- Red team
  {
    slug: "red-team-assessment",
    index: "S / 11",
    tag: "Objective-based · ATT&CK · Detection",
    title: "Red Team Assessment",
    navLabel: "Red Team Assessment",
    group: "services",
    layout: "programme",
    shortDesc:
      "Objective-based adversary simulation that tests whether your people, processes and technology detect and respond to a realistic attack across your organisation.",
    heroDesc:
      "A penetration test finds as many weaknesses as possible in a defined scope. A red team assessment asks a different question: could a capable attacker reach a specific objective, and would your team notice in time? We plan each exercise around agreed objectives and rules of engagement.",
    metaDesc:
      "Red team assessment: objective-based adversary simulation testing detection and response, mapped to MITRE ATT&CK, with a joint debrief for your defenders.",
    bullets: [
      "Objectives agreed with leadership in advance",
      "Detection and response tested, not only prevention",
      "Joint debrief with your defenders",
    ],
    challenges: [
      {
        title: "Controls are tested one at a time",
        desc: "Individual tests rarely show how small gaps combine into a path to critical systems or data.",
      },
      {
        title: "Detection is assumed, not proven",
        desc: "Monitoring tools may be in place, but it is often unclear whether real attacker activity would raise an alert and be acted on.",
      },
      {
        title: "Leadership needs evidence of resilience",
        desc: "Boards and regulators increasingly ask how the organisation would perform against a determined attacker.",
      },
    ],
    scope: [
      { area: "Objectives", detail: "Agreed targets such as access to a crown-jewel system, data set or payment process." },
      { area: "Initial access", detail: "External exposure, phishing or an assumed-breach starting point, as agreed." },
      { area: "Lateral movement", detail: "Identity, Active Directory, cloud and network paths towards the objectives." },
      { area: "Detection & response", detail: "Which actions were detected, escalated and contained, and when." },
      { area: "Optional vectors", detail: "Social engineering and physical access only when explicitly approved in writing." },
    ],
    focusAreas: [
      "Objective-based attack planning",
      "Identity & lateral movement paths",
      "Detection & response evaluation",
      "Joint debrief & purple-team replay",
    ],
    provePoints: [
      "Reach an agreed critical objective from a realistic starting point?",
      "Move through the environment without triggering an alert?",
      "Persist after the first detection?",
      "Exploit gaps between teams, tools or processes?",
    ],
    methodology: [
      { num: "01", title: "Planning & Rules of Engagement", desc: "Objectives, scope, legal authorisation and a trusted control group." },
      { num: "02", title: "Reconnaissance", desc: "Open-source and technical research to plan realistic attack paths." },
      { num: "03", title: "Execution", desc: "Initial access, movement and objective pursuit, logged step by step." },
      { num: "04", title: "Detection Review", desc: "Timeline compared with alerts and response actions." },
      { num: "05", title: "Debrief & Replay", desc: "Leadership report, technical report and joint session with defenders." },
    ],
    coverage: [
      { category: "Environments", items: ["Active Directory", "Entra ID", "Cloud tenants", "Endpoints", "Email"] },
      { category: "Frameworks", items: ["MITRE ATT&CK", "Cyber kill chain", "Assumed breach"] },
    ],
    standards: [
      "MITRE ATT&CK",
      "NIST Cybersecurity Framework 2.0",
      "ISO/IEC 27001:2022",
    ],
    prerequisites: [
      "Executive sponsor and written authorisation",
      "A small control group aware of the exercise",
      "Agreed objectives, exclusions and emergency stop procedure",
      "Contact path for de-confliction with your security operations team",
    ],
    deliverables: [
      "Executive Summary",
      "Attack Path Narrative",
      "Detection & Response Timeline",
      "Technical Findings Report",
      "Remediation Tracker",
      "Joint Debrief Session",
    ],
    faqs: [
      {
        q: "How is a red team different from a penetration test?",
        a: "A penetration test aims to find as many vulnerabilities as possible within a scope. A red team pursues specific objectives as a real attacker would and measures whether your detection and response work.",
      },
      {
        q: "Who in our organisation knows about the exercise?",
        a: "Only a small control group, usually including the executive sponsor and one security lead. They can stop the exercise at any time and de-conflict real incidents.",
      },
      {
        q: "Do you use social engineering or physical access?",
        a: "Only if you approve it explicitly in writing, with named limits. Many exercises use an assumed-breach starting point instead.",
      },
    ],
    related: ["firewall-infrastructure-security", "cloud-security", "security-architecture-review"],
  },

  // ---------------------------------------------------------------- CRA
  {
    slug: "cyber-resilience-act-readiness",
    index: "P / 01",
    tag: "Regulation (EU) 2024/2847",
    title: "EU Cyber Resilience Act Readiness",
    navLabel: "EU Cyber Resilience Act Readiness",
    group: "product",
    layout: "programme",
    shortDesc:
      "Gap assessment and technical testing to prepare products with digital elements for the EU Cyber Resilience Act's essential requirements and vulnerability-handling obligations.",
    heroDesc:
      "The Cyber Resilience Act sets security requirements for hardware and software products placed on the EU market. Vulnerability reporting obligations apply from 11 September 2026, and the main requirements from 11 December 2027. We help manufacturers understand where their products and processes stand, and produce the technical evidence they will need.",
    metaDesc:
      "EU Cyber Resilience Act readiness: product classification, Annex I gap assessment, security testing, SBOM and vulnerability-handling review for manufacturers.",
    bullets: [
      "Annex I essential requirements gap assessment",
      "Technical testing evidence for your documentation",
      "Vulnerability-handling process review",
    ],
    challenges: [
      {
        title: "Requirements apply to the whole product lifecycle",
        desc: "The CRA covers secure design, default configuration, updates and vulnerability handling for the full support period - not only a test before release.",
      },
      {
        title: "Classification decides the conformity route",
        desc: "Whether a product is default, important or critical determines if self-assessment is enough or a notified body is involved.",
      },
      {
        title: "Evidence must be documented",
        desc: "Manufacturers need technical documentation that shows how each essential requirement is met, including a software bill of materials.",
      },
    ],
    scope: [
      { area: "Product classification", detail: "Initial view of the product category and the likely conformity assessment route." },
      { area: "Annex I, Part I", detail: "Security properties: secure defaults, access control, data protection, attack-surface reduction, logging and updates." },
      { area: "Annex I, Part II", detail: "Vulnerability handling: SBOM, coordinated disclosure, security updates and advisories." },
      { area: "Technical testing", detail: "Device, firmware, application and cloud testing to support the gap assessment." },
      { area: "Reporting readiness", detail: "Processes for notifying actively exploited vulnerabilities and severe incidents." },
      { area: "Documentation", detail: "Review of risk assessment and technical documentation drafts." },
    ],
    focusAreas: [
      "Product classification & conformity route",
      "Annex I security requirements gap assessment",
      "SBOM & vulnerability-handling process",
      "Technical testing evidence",
    ],
    provePoints: [
      "Does the product ship with secure default settings?",
      "Can updates be delivered and verified securely for the support period?",
      "Is there a working process to receive, fix and disclose vulnerabilities?",
      "Do test results support each essential requirement you claim to meet?",
    ],
    methodology: [
      { num: "01", title: "Scoping & Classification", desc: "Products, versions, support period and likely category." },
      { num: "02", title: "Requirements Gap Assessment", desc: "Annex I requirements mapped to current design and processes." },
      { num: "03", title: "Technical Testing", desc: "Targeted testing of the product to confirm or challenge each claim." },
      { num: "04", title: "Process Review", desc: "SBOM, disclosure policy, update and reporting workflows." },
      { num: "05", title: "Readiness Report", desc: "Prioritised gap list and evidence for your technical documentation." },
    ],
    coverage: [
      { category: "Products", items: ["Connected devices", "Industrial components", "Embedded software", "Desktop & mobile apps"] },
      { category: "Evidence", items: ["SBOM (SPDX, CycloneDX)", "Test reports", "Risk assessment", "Disclosure policy"] },
    ],
    standards: [
      "Regulation (EU) 2024/2847 (Cyber Resilience Act)",
      "ETSI EN 303 645",
      "IEC 62443-4-1 & 4-2",
      "ISO/IEC 29147 & 30111",
    ],
    prerequisites: [
      "Product description, intended use and target markets",
      "Current architecture and update design",
      "Existing risk assessment and security documentation, if any",
      "Test units or access to the product for technical testing",
    ],
    deliverables: [
      "Requirements Gap Assessment",
      "Technical Testing Report",
      "Prioritised Remediation Plan",
      "SBOM & Disclosure Process Review",
      "Executive Summary",
      "Debrief Session",
    ],
    faqs: [
      {
        q: "Can you certify our product as CRA-compliant?",
        a: "No. We assess readiness and provide technical evidence. Manufacturers declare conformity themselves or, for some product categories, through a notified body. We do not issue conformity certificates.",
      },
      {
        q: "When do the obligations apply?",
        a: "The regulation entered into force on 10 December 2024. Reporting obligations for actively exploited vulnerabilities and severe incidents apply from 11 September 2026, and most other obligations from 11 December 2027.",
      },
      {
        q: "Does the CRA apply to us if we are outside the EU?",
        a: "It applies to products with digital elements made available on the EU market, wherever the manufacturer is based. Importers and distributors also have obligations.",
      },
    ],
    related: ["iec-62443-security-assessment", "secure-product-development", "firmware-security-assessment"],
  },

  // ---------------------------------------------------------------- IEC 62443
  {
    slug: "iec-62443-security-assessment",
    index: "P / 02",
    tag: "IEC 62443-4-1 · 4-2 · 3-3",
    title: "IEC 62443 Security Assessment",
    navLabel: "IEC 62443 Security Assessment",
    group: "product",
    layout: "programme",
    shortDesc:
      "Assessment of industrial products, systems and development processes against IEC 62443 requirements, with technical testing to support the evidence.",
    heroDesc:
      "IEC 62443 is the reference series for industrial automation and control system security. We assess component and system requirements, development-process maturity and zone design against the relevant parts of the standard, and test the product to support the evidence.",
    metaDesc:
      "IEC 62443 security assessment for manufacturers, integrators and asset owners: 4-1 process, 4-2 component and 3-3 system requirements, with technical testing.",
    bullets: [
      "Gap assessment against the relevant parts",
      "Security level targets reviewed",
      "Testing evidence to support your documentation",
    ],
    challenges: [
      {
        title: "Different parts apply to different roles",
        desc: "Manufacturers, integrators and asset owners each have their own requirements. Knowing which part applies is the first step.",
      },
      {
        title: "Requirements need technical proof",
        desc: "Claims about authentication, integrity or update security must be backed by test results, not only design documents.",
      },
      {
        title: "Process maturity matters as much as the product",
        desc: "IEC 62443-4-1 expects a repeatable secure development lifecycle, including threat modelling, testing and vulnerability handling.",
      },
    ],
    scope: [
      { area: "IEC 62443-4-1", detail: "Secure development lifecycle practices of the product supplier." },
      { area: "IEC 62443-4-2", detail: "Technical security requirements for components: embedded devices, host and network devices, software applications." },
      { area: "IEC 62443-3-3", detail: "System security requirements and security levels for integrated systems." },
      { area: "IEC 62443-3-2", detail: "Risk assessment, zones and conduits for system design." },
      { area: "Technical testing", detail: "Testing of the component or system to verify the claimed requirements." },
    ],
    focusAreas: [
      "Role and applicable-part identification",
      "Component & system requirement gap assessment",
      "Secure development lifecycle review",
      "Verification testing",
    ],
    provePoints: [
      "Do the implemented controls meet the target security level?",
      "Can each claimed requirement be demonstrated by a test?",
      "Is the development process repeatable and documented?",
      "Are zones and conduits designed to contain a compromise?",
    ],
    methodology: [
      { num: "01", title: "Scoping", desc: "Role, applicable parts, product or system boundary and target security level." },
      { num: "02", title: "Documentation Review", desc: "Policies, design documents and existing evidence." },
      { num: "03", title: "Requirement Assessment", desc: "Each requirement rated as met, partially met or not met." },
      { num: "04", title: "Technical Verification", desc: "Testing to confirm the most important requirements." },
      { num: "05", title: "Gap Report & Roadmap", desc: "Prioritised gaps and a plan towards your target." },
    ],
    coverage: [
      { category: "Roles", items: ["Product suppliers", "System integrators", "Asset owners"] },
      { category: "Parts", items: ["2-1", "3-2", "3-3", "4-1", "4-2"] },
    ],
    standards: [
      "IEC 62443-2-1",
      "IEC 62443-3-2 & 3-3",
      "IEC 62443-4-1 & 4-2",
      "EU Cyber Resilience Act",
    ],
    prerequisites: [
      "Your role (supplier, integrator or asset owner) and the product or system in scope",
      "Target security level, if already defined",
      "Existing development and security process documentation",
      "Access to the product or a representative system for testing",
    ],
    deliverables: [
      "Requirement-by-Requirement Gap Assessment",
      "Technical Verification Report",
      "Prioritised Roadmap",
      "Executive Summary",
      "Debrief Session",
    ],
    faqs: [
      {
        q: "Is this an IEC 62443 certification?",
        a: "No. It is an independent gap assessment and technical verification. Certification is issued by accredited certification bodies. Our report helps you prepare for that process.",
      },
      {
        q: "Which part of IEC 62443 applies to us?",
        a: "Product suppliers usually start with 4-1 and 4-2, integrators with 3-2 and 3-3, and asset owners with 2-1 and 3-2. We confirm the applicable parts during scoping.",
      },
      {
        q: "How does this relate to the CRA?",
        a: "IEC 62443 requirements overlap substantially with the CRA's essential requirements for industrial products, so one assessment can support both.",
      },
    ],
    related: ["cyber-resilience-act-readiness", "ot-industrial-cybersecurity", "secure-product-development"],
  },

  // ---------------------------------------------------------------- SDL
  {
    slug: "secure-product-development",
    index: "P / 03",
    tag: "SDL · Threat modelling · SBOM",
    title: "Secure Product Development",
    navLabel: "Secure Product Development",
    group: "product",
    layout: "programme",
    shortDesc:
      "Support for engineering teams building security into the product lifecycle: threat modelling, security requirements, testing strategy, SBOM and vulnerability handling.",
    heroDesc:
      "Security found at the end of a project is expensive to fix. We work with your engineering and product teams to build security into requirements, design, testing and release, in a way that fits how your teams already work.",
    metaDesc:
      "Secure product development support: lifecycle review, threat modelling, security requirements, testing strategy, SBOM and vulnerability disclosure.",
    bullets: [
      "Lifecycle review against recognised frameworks",
      "Threat models for your products",
      "Practical steps your teams can adopt",
    ],
    challenges: [
      {
        title: "Security arrives too late",
        desc: "Design flaws found during a pre-release test often need rework that delays launch.",
      },
      {
        title: "Regulation now expects a process",
        desc: "The CRA and IEC 62443-4-1 expect a documented, repeatable secure development lifecycle.",
      },
      {
        title: "Teams need practical guidance",
        desc: "Engineers need clear requirements and threat models, not generic policy documents.",
      },
    ],
    scope: [
      { area: "Lifecycle review", detail: "Current practices compared with NIST SSDF and IEC 62443-4-1." },
      { area: "Threat modelling", detail: "Workshops producing threat models for products or features." },
      { area: "Security requirements", detail: "Requirements derived from threat models and applicable standards." },
      { area: "Testing strategy", detail: "Where code review, SAST, dependency scanning and penetration testing fit." },
      { area: "Supply chain", detail: "SBOM generation, component policy and update planning." },
      { area: "Vulnerability handling", detail: "Disclosure policy, intake, triage and advisory process." },
    ],
    focusAreas: [
      "Secure development lifecycle review",
      "Threat modelling workshops",
      "Security requirements & testing strategy",
      "SBOM & vulnerability disclosure process",
    ],
    provePoints: [
      "Are security requirements defined before design starts?",
      "Are threats identified and tracked for each product?",
      "Is every release checked for known-vulnerable components?",
      "Can an external researcher report a vulnerability and get a response?",
    ],
    methodology: [
      { num: "01", title: "Discovery", desc: "Interviews and document review of current practices." },
      { num: "02", title: "Maturity Assessment", desc: "Practices compared with NIST SSDF and IEC 62443-4-1." },
      { num: "03", title: "Threat Modelling", desc: "Workshops on priority products or features." },
      { num: "04", title: "Improvement Plan", desc: "Prioritised, practical changes for each team." },
      { num: "05", title: "Follow-up", desc: "Review of progress at an agreed interval." },
    ],
    coverage: [
      { category: "Frameworks", items: ["NIST SSDF (SP 800-218)", "IEC 62443-4-1", "OWASP SAMM"] },
      { category: "Practices", items: ["Threat modelling", "Code review", "SAST / SCA", "SBOM", "Disclosure policy"] },
    ],
    standards: [
      "NIST SP 800-218 (SSDF)",
      "IEC 62443-4-1",
      "OWASP SAMM",
      "ISO/IEC 29147 & 30111",
      "EU Cyber Resilience Act, Annex I Part II",
    ],
    prerequisites: [
      "Access to engineering, product and security leads for interviews",
      "Existing process documentation, templates and tooling list",
      "One or two priority products for threat modelling",
    ],
    deliverables: [
      "Lifecycle Maturity Assessment",
      "Threat Models",
      "Security Requirements Baseline",
      "Prioritised Improvement Plan",
      "Workshop Sessions",
    ],
    faqs: [
      {
        q: "Do you replace our security team?",
        a: "No. We work alongside your engineers and security staff and leave practices they can run themselves.",
      },
      {
        q: "Is this only for large organisations?",
        a: "No. The recommendations are scaled to your team size and release process. Small teams usually start with threat modelling, dependency management and a disclosure policy.",
      },
      {
        q: "Can this be combined with testing?",
        a: "Yes. Many clients pair a lifecycle review with a firmware, application or hardware assessment of the same product.",
      },
    ],
    related: ["cyber-resilience-act-readiness", "security-architecture-review", "iec-62443-security-assessment"],
  },

  // ---------------------------------------------------------------- Architecture
  {
    slug: "security-architecture-review",
    index: "P / 04",
    tag: "Design review · Trust boundaries",
    title: "Security Architecture Review",
    navLabel: "Security Architecture Review",
    group: "product",
    layout: "programme",
    shortDesc:
      "Design-level review of applications, cloud platforms and connected products to find structural weaknesses in trust boundaries, identity, data flows and segmentation before they are built or scaled.",
    heroDesc:
      "Some weaknesses are built into the design. We review architecture documents, data flows and configurations with your architects to identify structural risks - where trust is assumed, where data crosses boundaries and where one compromise could spread.",
    metaDesc:
      "Security architecture review of applications, cloud platforms and connected products: trust boundaries, identity, data flows, segmentation and resilience.",
    bullets: [
      "Review with your architects, not only documents",
      "Trust boundaries and data flows mapped",
      "Design changes prioritised by risk",
    ],
    challenges: [
      {
        title: "Design flaws are expensive to fix later",
        desc: "Changing identity models, tenancy or segmentation after launch can require major rework.",
      },
      {
        title: "Systems grow faster than their diagrams",
        desc: "New services, integrations and cloud accounts create trust relationships nobody reviewed as a whole.",
      },
      {
        title: "Testing alone does not show the whole design",
        desc: "Penetration tests find exploitable issues within a scope; an architecture review looks at the structure behind them.",
      },
    ],
    scope: [
      { area: "Context & assets", detail: "Business functions, critical data and external dependencies." },
      { area: "Trust boundaries", detail: "Where identity, network or tenant boundaries exist and how they are enforced." },
      { area: "Identity & access", detail: "Authentication, authorisation, service identities and privilege design." },
      { area: "Data flows", detail: "Storage, encryption, key management and data moving between components." },
      { area: "Resilience", detail: "Segmentation, logging, monitoring, backup and recovery design." },
    ],
    focusAreas: [
      "Trust boundary & tenancy design",
      "Identity, privilege & secrets management",
      "Data flow & encryption design",
      "Segmentation, logging & resilience",
    ],
    provePoints: [
      "Would compromise of one component lead to compromise of others?",
      "Is tenant or customer data separated by design?",
      "Are privileged identities and secrets limited and monitored?",
      "Could the system detect and recover from an attack?",
    ],
    methodology: [
      { num: "01", title: "Document Review", desc: "Architecture diagrams, data flows and configuration." },
      { num: "02", title: "Architect Workshops", desc: "Walk-through of design decisions with your team." },
      { num: "03", title: "Threat Analysis", desc: "Threats identified per boundary and data flow." },
      { num: "04", title: "Targeted Validation", desc: "Spot checks of configuration to confirm key assumptions." },
      { num: "05", title: "Recommendations", desc: "Design changes prioritised by risk and effort." },
    ],
    coverage: [
      { category: "Systems", items: ["Web & SaaS platforms", "Cloud landing zones", "Connected products", "Enterprise networks"] },
      { category: "Methods", items: ["Threat modelling (STRIDE)", "Data-flow analysis", "Zero-trust review"] },
    ],
    standards: [
      "NIST SP 800-207 (Zero Trust Architecture)",
      "NIST Cybersecurity Framework 2.0",
      "ISO/IEC 27001:2022",
      "OWASP ASVS",
      "IEC 62443-3-2",
    ],
    prerequisites: [
      "Architecture diagrams and data-flow descriptions",
      "Availability of lead architects for workshops",
      "Read access to relevant cloud or configuration consoles for validation",
    ],
    deliverables: [
      "Architecture Risk Report",
      "Annotated Data-Flow Diagrams",
      "Threat Model",
      "Prioritised Design Recommendations",
      "Debrief Session",
    ],
    faqs: [
      {
        q: "When is the best time for an architecture review?",
        a: "Before a major build, migration or launch - while design changes are still cheap. It is also useful for mature systems that have grown without a recent review.",
      },
      {
        q: "Is this a penetration test?",
        a: "No. It is a design review with targeted validation. It is often followed by a penetration test that focuses on the areas the review identifies.",
      },
      {
        q: "What if our documentation is incomplete?",
        a: "That is common. Part of the engagement is producing accurate data-flow diagrams with your team.",
      },
    ],
    related: ["cloud-security", "secure-product-development", "api-security-assessment"],
  },
];
