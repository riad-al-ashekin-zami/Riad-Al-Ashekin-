import { PageFaq } from '../../types';

export const telecomInternetInfrastructureBangladeshFaqs: PageFaq[] = [
  {
    question: 'Who are the mobile telecom operators in Bangladesh and how large is the subscriber base?',
    answer:
      'Bangladesh has four active mobile network operators regulated by BTRC: Grameenphone (GP), Robi Axiata (incorporating Airtel), Banglalink, and state-owned Teletalk. According to BTRC data as of September 2026, total active mobile subscribers reached approximately 191.39 million (measured on 90-day active SIM rules), led by Grameenphone (~87.16M) and Robi (~59.23M).'
  },
  {
    question: 'What is the difference between an MNO, an IGW, an IIG, an NTTN, and an ISP in Bangladesh?',
    answer:
      'Under BTRC’s layered licensing framework: MNOs (Grameenphone, Robi, Banglalink, Teletalk) operate mobile cellular radio networks; IGWs handle international voice termination; IIGs route international internet bandwidth from submarine cables (BSCPLC) and ITCs; NTTNs (Fiber@Home, Summit Communications, Bahon) lease domestic fiber backhaul; and ISPs sell broadband directly to homes and offices.'
  },
  {
    question: 'Which companies operate Bangladesh’s submarine cables and nationwide fiber backbone?',
    answer:
      'Bangladesh Submarine Cables PLC (BSCPLC) operates the state-owned SEA-ME-WE-4 (Cox’s Bazar), SEA-ME-WE-5 (Kuakata), and upcoming SEA-ME-WE-6 international submarine cable capacity alongside licensed International Terrestrial Cable (ITC) operators. Domestically, private NTTNs led by Fiber@Home, Summit Communications, and Bahon Limited plus BTCL operate nationwide fiber-optic backbones.'
  },
  {
    question: 'Which companies own and manage telecom towers in Bangladesh?',
    answer:
      'Following BTRC’s Tower Sharing licensing framework, independent tower companies (Towercos) build and lease passive mast, power, and solar infrastructure to mobile operators—led by EDOTCO Bangladesh (Axiata/edotco Group) and Summit Towers Limited alongside AB High-Tech and Kirtonkhola.'
  }
];

export const telecomInternetInfrastructureBangladeshMarkdown = `Understanding **telecom and internet infrastructure companies in Bangladesh** requires looking beneath the SIM card or home Wi-Fi router. Under the **Bangladesh Telecommunication Regulatory Commission (BTRC)** layered licensing architecture, voice calls, mobile 4G/5G data, submarine internet bandwidth, domestic fiber backhaul, and passive cell towers are operated by distinct licensed entities—not one vertically merged monopoly.

According to **BTRC official statistics as of September 2026**, Bangladesh records **191.39 million active mobile subscribers** (90-day biometric active window) and **137.81 million total internet subscribers** (~122.26 million mobile internet and ~15.40 million fixed ISP/PSTN connections).

This guide maps Bangladesh's **four mobile operators (MNOs)**, **IGW, IIG, submarine cable (BSCPLC), NTTN, and Towerco** infrastructure operators—and clarifies when businesses need a wholesale infrastructure partner versus a retail broadband ISP.

---

## **1. Mobile Network Operators (MNOs) in Bangladesh (BTRC Sept 2026 Context)**

Bangladesh's cellular market consists of three private multinational-backed operators and one state-owned operator, all holding unified access and 4G/5G spectrum licenses under BTRC:

| Mobile Operator | Parent / Corporate Ownership | Active Subscribers (BTRC Sept 2026) | Enterprise & Network Profile |
| :--- | :--- | :--- | :--- |
| **Grameenphone Ltd. (GP)** | Telenor Group (Norway, majority) & Grameen Telecom (**DSE: GP**) | **~87.16 million** | #1 market share & largest DSE-listed company; nationwide 4G footprint & enterprise IoT/M2M |
| **Robi Axiata PLC** | Axiata Group (Malaysia) & Bharti Airtel (**DSE: ROBI**) | **~59.23 million** | Operates Robi & Airtel brands; strong 4G spectrum efficiency, enterprise cloud & b2b digital suites |
| **Banglalink Digital Communications** | VEON Ltd. (Global telecom group) | **~38.07 million** | Nationwide 4G network operator (*Toffee* OTT, digital enterprise & retail data tiers) |
| **Teletalk Bangladesh Ltd.** | Government of Bangladesh (State-owned) | **~6.93 million** | Public-sector mobile operator with preferential fee/govt-portal integration |

*Note: Because Bangladesh allows multi-SIM ownership and BTRC counts SIMs active within the preceding 90 days, total subscriber figures (~191.39M) exceed unique national population.*

---

## **2. Bangladesh's Layered Telecom & Internet Infrastructure Stack**

Unlike markets where one company lays submarine cables, domestic fiber, and home broadband end-to-end, **BTRC separates international gateways, domestic fiber transport, passive towers, and last-mile retail ISPs**:

| License Layer | Core Infrastructure Function | Key Operators in Bangladesh |
| :--- | :--- | :--- |
| **Submarine Cables (BSCPLC)** | International high-capacity subsea fiber landings | **Bangladesh Submarine Cables PLC** (SEA-ME-WE-4 Cox's Bazar, SEA-ME-WE-5 Kuakata & SEA-ME-WE-6 rollout) |
| **ITC (Int'l Terrestrial Cable)** | Cross-border terrestrial fiber redundancy via India | Summit Communications, Fiber@Home Global, Novocom, bdHUB, Mango, 1Asia |
| **IGW (Int'l Gateway)** | International voice call routing & termination | State-owned **BTCL** + licensed private IGWs (e.g., Bangla Trac, Novotel, Mir Telecom, Roots) |
| **ICX (Interconnection Exchange)** | Domestic voice call routing between MNOs & PSTNs | Licensed ICX operators bridging GP, Robi, Banglalink, Teletalk & IPTSP networks |
| **IIG (Int'l Internet Gateway)** | Wholesale IP transit purchased by ISPs & data centers | 20+ licensed IIGs including **BTCL, Fiber@Home Global, Summit, Mango, Level3 Carrier, BDCOM** |
| **NTTN (Nationwide Telecom Transmission)** | Dark fiber & domestic MPLS/lambda backhaul across 64 districts | **BTCL**, **Fiber@Home Ltd.**, **Summit Communications**, **Bahon Ltd.** |
| **Towercos (Tower Sharing)** | Passive telecom masts, power, battery/solar & site maintenance | **EDOTCO Bangladesh**, **Summit Towers Ltd.**, AB High-Tech Consortium, Kirtonkhola |

---

## **3. NTTNs, IIGs & Towercos: Why They Matter for Enterprise Connectivity**

For banks, hospitals, factory complexes, and SaaS data centers, outages rarely happen because of the wireless router—they happen when road digging cuts an un-redundant **NTTN fiber ring** or grid power fails at a tower:

* **Fiber@Home & Summit Communications:** As Bangladesh's two dominant private **NTTN** operators alongside state-owned **BTCL** and newer entrant **Bahon**, they lease the nationwide optical backbone carrying 4G tower traffic, bank ATM links, and corporate WAN circuits.
* **Submarine Cable Diversity (SEA-ME-WE-4/5/6 & ITC):** Critical enterprises verify whether their upstream **IIG** holds multi-homed capacity across **SEA-ME-WE-4 (Cox's Bazar)**, **SEA-ME-WE-5 (Kuakata)**, private submarine consortium builds, and **ITC terrestrial routes** so a single Red Sea or Bay of Bengal anchor cut does not cripple international latency.
* **Towercos & Green Power:** **EDOTCO Bangladesh** and **Summit Towers** now manage tens of thousands of shared multi-tenant towers nationwide, deploying lithium-ion backup banks and solar hybrid power to protect rural 4G uptime.

Looking for home or office broadband packages rather than wholesale infrastructure? Compare retail fiber plans, BDIX speeds, and BTRC tariffs in our [best ISP in Bangladesh](/best-isp-in-bangladesh/) guide, evaluate SME hosting in our [best web hosting in Bangladesh](/best-web-hosting-in-bangladesh/) comparison, or review Tier III/IV colocation facilities in our [cybersecurity, cloud, and data center companies in Bangladesh](/cybersecurity-cloud-and-data-center-companies-in-bangladesh/) guide.

---

## **4. Enterprise Telecom & Connectivity Procurement Checklist**

Before signing a multi-branch DIA (Dedicated Internet Access), MPLS VPN, or bulk enterprise SIM contract:

1. **Require Dual-NTTN Last-Mile Path Diversity:** For mission-critical offices, verify your corporate ISP delivers two physically separated fiber paths (for example, Fiber@Home primary + Summit/BTCL backup) entering different sides of the building.
2. **Audit Submarine + ITC Failover:** Ask your corporate provider for their live BGP ASN upstream mix across **BSCPLC** submarine landings and **ITC** border links.
3. **Check BTRC Licensing Status:** Confirm active IIG, NTTN, or nationwide ISP standing directly on [btrc.gov.bd](https://btrc.gov.bd/) before paying multi-month advance deposits.
4. **Separate Voice/IPTSP & Data SLAs:** Enterprises running outbound/inbound customer centers should verify SIP trunking and IPTSP compliance alongside [call center and BPO companies in Bangladesh](/call-center-and-bpo-companies-in-bangladesh/) standards.

---

## **Frequently Asked Questions**

### **Who are the mobile telecom operators in Bangladesh and how large is the subscriber base?**

Four MNOs operate in Bangladesh: **Grameenphone (~87.16M)**, **Robi Axiata (~59.23M)**, **Banglalink (~38.07M)**, and **Teletalk (~6.93M)**—totaling **191.39 million** active subscribers in BTRC September 2026 disclosures.

### **What is the difference between an MNO, an IGW, an IIG, an NTTN, and an ISP in Bangladesh?**

MNOs run cellular mobile networks, IGWs route international voice calls, IIGs provide wholesale international internet bandwidth, NTTNs operate domestic inter-district fiber optic backhaul, and ISPs deliver retail fiber broadband to homes and offices.

### **Which companies operate Bangladesh's submarine cables and nationwide fiber backbone?**

**BSCPLC** operates international submarine cables (SEA-ME-WE-4, SEA-ME-WE-5, and SEA-ME-WE-6 expansion), **ITC operators** run cross-border terrestrial fiber, and **BTCL, Fiber@Home, Summit Communications, and Bahon** operate nationwide domestic **NTTN** fiber grids.

### **Which companies own and manage telecom towers in Bangladesh?**

Independent licensed Towercos—led by **EDOTCO Bangladesh** and **Summit Towers Ltd.**—build, own, and lease shared telecom towers and power infrastructure across Bangladesh.

---

## **Final Takeaway**

Bangladesh's telecom sector is far deeper than consumer SIM brands: **BSCPLC, ITCs, IIGs, NTTNs (Fiber@Home, Summit, Bahon, BTCL), and Towercos (EDOTCO, Summit Towers)** form the hidden carrier layer powering every bank branch, factory ERP, and retail ISP nationwide.
`;
