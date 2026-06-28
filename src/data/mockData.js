// All data in this file is fictional sample data for demo purposes only.

export const industries = [
  'SaaS',
  'Fintech',
  'HR Tech',
  'IT Services',
  'Logistics Tech',
  'E-commerce Platforms',
]

export const companySizes = ['1–50', '50–500', '500–2,000', '2,000+']

export const regions = [
  'India',
  'Southeast Asia',
  'Middle East',
  'North America',
  'Europe',
]

export const icpDefaults = {
  industry: 'SaaS',
  companySize: '50–500',
  region: 'India',
  jobRoles: 'Head of Sales, Founder',
  keywords: 'hiring sales team',
}

export const initialLeads = [
  {
    id: 'ld-001',
    company: 'Northbridge Cloud',
    industry: 'SaaS',
    employees: 180,
    location: 'Bengaluru, India',
    trigger: 'Hiring for sales team',
    signals: ['Hiring for sales team', 'Headcount up 22% in 60 days'],
    score: 88,
    status: 'Pending Review',
    contact: {
      name: 'Aditi Rao',
      role: 'Head of Sales',
      linkedin: 'linkedin.com/in/aditi-rao',
      email: 'aditi.rao@northbridgecloud.io',
    },
    overview:
      'Northbridge Cloud builds workflow automation software for mid-market logistics firms. The company has grown from 90 to 180 employees over the last year and recently opened a second office in Bengaluru.',
    whyRelevant:
      'Matches the target profile on industry, size, and region. Three sales-team job postings went live in the last two weeks, indicating active pipeline expansion.',
    outreachAngle:
      'Reference their recent sales hiring push and ask how they are onboarding new reps — position your product as a way to get new hires productive faster.',
    lastUpdated: '2 hours ago',
  },
  {
    id: 'ld-002',
    company: 'Verve Analytics',
    industry: 'SaaS',
    employees: 95,
    location: 'Hyderabad, India',
    trigger: 'Raised Series A funding',
    signals: ['Raised Series A funding', 'New VP of Sales hired'],
    score: 92,
    status: 'Approved',
    contact: {
      name: 'Karan Mehta',
      role: 'Founder & CEO',
      linkedin: 'linkedin.com/in/karan-mehta',
      email: 'karan@verveanalytics.com',
    },
    overview:
      'Verve Analytics provides customer analytics dashboards for D2C brands. The company closed a Series A round last month and is scaling its go-to-market team.',
    whyRelevant:
      'Fresh funding plus a newly hired VP of Sales strongly suggests budget is available and the go-to-market motion is being rebuilt from scratch.',
    outreachAngle:
      'Congratulate on the raise and offer a short briefing on how peer companies structure their sales stack right after a Series A.',
    lastUpdated: '1 day ago',
  },
  {
    id: 'ld-003',
    company: 'Loopstack',
    industry: 'SaaS',
    employees: 240,
    location: 'Pune, India',
    trigger: 'Hiring for sales team',
    signals: ['Hiring for sales team', 'Expanding to new region'],
    score: 81,
    status: 'Pending Review',
    contact: {
      name: 'Priya Nair',
      role: 'Head of Sales',
      linkedin: 'linkedin.com/in/priya-nair',
      email: 'priya.nair@loopstack.dev',
    },
    overview:
      'Loopstack sells a low-code integration platform to mid-size enterprises. They are opening a Gurugram office to support expansion into North India.',
    whyRelevant:
      'Regional expansion combined with active sales hiring is a strong signal of near-term tooling and process needs for a growing team.',
    outreachAngle:
      'Lead with how distributed sales teams stay aligned across offices, tying it to their North India expansion.',
    lastUpdated: '5 hours ago',
  },
  {
    id: 'ld-004',
    company: 'Brightline CRM',
    industry: 'SaaS',
    employees: 130,
    location: 'Gurugram, India',
    trigger: 'Leadership change — new VP Sales',
    signals: ['Leadership change — new VP Sales'],
    score: 74,
    status: 'New',
    contact: {
      name: 'Rohan Sharma',
      role: 'VP Sales',
      linkedin: 'linkedin.com/in/rohan-sharma',
      email: 'rohan.sharma@brightlinecrm.com',
    },
    overview:
      'Brightline CRM offers a lightweight CRM for small sales teams. A new VP of Sales joined three weeks ago after the previous leader departed.',
    whyRelevant:
      'New sales leaders typically re-evaluate their tooling and process within the first 90 days, making this a good entry window.',
    outreachAngle:
      'Reach out with a short note welcoming them to the role and offering a peer benchmark on team ramp-up practices.',
    lastUpdated: '3 days ago',
  },
  {
    id: 'ld-005',
    company: 'Atlas Workflow',
    industry: 'IT Services',
    employees: 410,
    location: 'Chennai, India',
    trigger: 'Product launch',
    signals: ['Product launch', 'Hiring for sales team'],
    score: 69,
    status: 'On Hold',
    contact: {
      name: 'Sneha Iyer',
      role: 'Head of Sales',
      linkedin: 'linkedin.com/in/sneha-iyer',
      email: 'sneha.iyer@atlasworkflow.com',
    },
    overview:
      'Atlas Workflow provides managed IT services with a recently launched automation add-on aimed at enterprise clients.',
    whyRelevant:
      'New product launch usually means a temporary sales push, but company size is at the upper edge of the target profile.',
    outreachAngle:
      'Ask how the new product launch is changing their outbound motion and whether the current stack can keep pace.',
    lastUpdated: '4 days ago',
  },
  {
    id: 'ld-006',
    company: 'Solace HR Tech',
    industry: 'HR Tech',
    employees: 60,
    location: 'Mumbai, India',
    trigger: 'Hiring for sales team',
    signals: ['Hiring for sales team'],
    score: 58,
    status: 'Rejected',
    contact: {
      name: 'Vikram Joshi',
      role: 'Founder',
      linkedin: 'linkedin.com/in/vikram-joshi',
      email: 'vikram@solacehr.com',
    },
    overview:
      'Solace HR Tech builds payroll software for small businesses. They posted two sales roles but team size remains small.',
    whyRelevant:
      'Below the target deal size in past outreach attempts — team and budget size may not support the typical contract value yet.',
    outreachAngle:
      'Not currently a priority fit. Revisit in two quarters once headcount and funding stage progress further.',
    lastUpdated: '6 days ago',
  },
  {
    id: 'ld-007',
    company: 'Fern Logistics Tech',
    industry: 'Logistics Tech',
    employees: 320,
    location: 'Delhi NCR, India',
    trigger: 'Expanding to new region',
    signals: ['Expanding to new region', 'Increased hiring velocity'],
    score: 77,
    status: 'Pending Review',
    contact: {
      name: 'Anjali Desai',
      role: 'Head of Sales',
      linkedin: 'linkedin.com/in/anjali-desai',
      email: 'anjali.desai@fernlogistics.io',
    },
    overview:
      'Fern Logistics Tech builds fleet management software and is expanding operations into Southern India over the next two quarters.',
    whyRelevant:
      'Regional expansion paired with a rising hiring rate suggests new territory teams will need ramp-up support soon.',
    outreachAngle:
      'Offer a short comparison of how similar logistics-tech sales teams structure territory coverage during expansion.',
    lastUpdated: '8 hours ago',
  },
  {
    id: 'ld-008',
    company: 'Quanta Robotics',
    industry: 'SaaS',
    employees: 150,
    location: 'Noida, India',
    trigger: 'New funding round',
    signals: ['New funding round', 'Hiring for sales team'],
    score: 85,
    status: 'Approved',
    contact: {
      name: 'Devansh Gupta',
      role: 'Founder & CEO',
      linkedin: 'linkedin.com/in/devansh-gupta',
      email: 'devansh@quantarobotics.ai',
    },
    overview:
      'Quanta Robotics sells warehouse automation software to manufacturing clients. The company recently closed a growth round and is hiring across go-to-market functions.',
    whyRelevant:
      'Fresh capital and active sales hiring both point to budget availability and an imminent need for sales enablement tooling.',
    outreachAngle:
      'Congratulate on the funding news and ask about plans for scaling the sales org over the next two quarters.',
    lastUpdated: '12 hours ago',
  },
]

export const initialActivity = [
  { id: 'act-001', text: 'Lead approved — Verve Analytics', time: '10 min ago' },
  { id: 'act-002', text: 'New signal detected — Quanta Robotics: new funding round', time: '1 hour ago' },
  { id: 'act-003', text: 'Contact enriched — Priya Nair, Head of Sales at Loopstack', time: '3 hours ago' },
  { id: 'act-004', text: 'Lead placed on hold — Atlas Workflow', time: 'Yesterday' },
  { id: 'act-005', text: 'Target profile updated — SaaS / India', time: '2 days ago' },
]

export const plannerStepsDefault = [
  {
    id: 'step-1',
    title: 'Target Profile',
    description: 'Reads your saved ICP — industry, company size, region, roles, and keywords — to define what counts as a match.',
    status: 'Complete',
  },
  {
    id: 'step-2',
    title: 'Find Leads',
    description: 'Scans configured web and market sources for companies that match the target profile.',
    status: 'Complete',
  },
  {
    id: 'step-3',
    title: 'Check Signals',
    description: 'Looks for qualifying triggers such as hiring activity, funding news, or leadership changes.',
    status: 'In Progress',
  },
  {
    id: 'step-4',
    title: 'Enrich Contact',
    description: 'Identifies a relevant decision-maker per company and attaches email, phone, and LinkedIn details.',
    status: 'Pending',
  },
  {
    id: 'step-5',
    title: 'Review',
    description: 'Places enriched leads in the review queue for a human decision before any outreach happens.',
    status: 'Pending',
  },
]

// Pool of mock leads a "planner cycle" can surface — used to simulate discovery
export const newLeadPool = [
  {
    id: 'ld-009',
    company: 'Crestpoint SaaS',
    industry: 'SaaS',
    employees: 110,
    location: 'Hyderabad, India',
    trigger: 'Hiring for sales team',
    signals: ['Hiring for sales team', 'New office opened'],
    score: 83,
    status: 'Pending Review',
    contact: {
      name: 'Meera Pillai',
      role: 'Head of Sales',
      linkedin: 'linkedin.com/in/meera-pillai',
      email: 'meera.pillai@crestpointsaas.com',
    },
    overview:
      'Crestpoint SaaS provides subscription billing software and just opened a new delivery center in Hyderabad.',
    whyRelevant:
      'New office opening alongside active sales postings suggests a team that is scaling outbound capacity.',
    outreachAngle:
      'Ask how the new office is changing their sales coverage model and where the gaps are.',
    lastUpdated: 'Just now',
  },
  {
    id: 'ld-010',
    company: 'Ridgeline Data',
    industry: 'SaaS',
    employees: 70,
    location: 'Chennai, India',
    trigger: 'New funding round',
    signals: ['New funding round'],
    score: 79,
    status: 'Pending Review',
    contact: {
      name: 'Tanvi Bhatt',
      role: 'Founder',
      linkedin: 'linkedin.com/in/tanvi-bhatt',
      email: 'tanvi@ridgelinedata.io',
    },
    overview:
      'Ridgeline Data builds analytics infrastructure for fintech clients and closed a seed extension two weeks ago.',
    whyRelevant:
      'Recent funding often precedes a hiring and tooling push within the following quarter.',
    outreachAngle:
      'Open with a note on the funding news and ask about go-to-market plans for the next two quarters.',
    lastUpdated: 'Just now',
  },
]
