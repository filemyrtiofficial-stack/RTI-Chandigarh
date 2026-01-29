/**
 * Chandigarh Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface JammuAndKashmirDepartmentSection {
  category: string;
  items: string[];
}

// Alias for Rajasthan (using same structure as Jammu and Kashmir)
export type DepartmentSection = JammuAndKashmirDepartmentSection;

export const jammuAndKashmirDepartments: JammuAndKashmirDepartmentSection[] = [
  {
    category: 'RTI Chandigarh General Administration & Home Affairs',
    items: [
      'RTI Chandigarh General Administration Department',
      'RTI Chandigarh Home Department',
      'RTI Chandigarh Police Department',
      'RTI Chandigarh Prisons Department',
      'RTI Chandigarh Law, Justice & Parliamentary Affairs Department',
      'RTI Chandigarh Disaster Management, Relief, Rehabilitation & Reconstruction Department',
      'RTI Chandigarh Election Department',
    ],
  },
  {
    category: 'RTI Chandigarh Finance, Planning & Revenue',
    items: [
      'RTI Chandigarh Finance Department',
      'RTI Chandigarh Planning, Development & Monitoring Department',
      'RTI Chandigarh Revenue Department',
      'RTI Chandigarh Excise & Taxation Department',
      'RTI Chandigarh Registration & Stamps Department',
      'RTI Chandigarh Treasuries & Accounts Department',
      'RTI Chandigarh Estates Department',
    ],
  },
  {
    category: 'RTI Chandigarh Education & Skill Development',
    items: [
      'RTI Chandigarh School Education Department',
      'RTI Chandigarh Higher Education Department',
      'RTI Chandigarh Technical Education Department',
      'RTI Chandigarh Skill Development Department',
      'RTI Chandigarh Youth Services & Sports Department',
      'RTI Chandigarh Science & Technology Department',
    ],
  },
  {
    category: 'RTI Chandigarh Health & Medical Services',
    items: [
      'RTI Chandigarh Health & Medical Education Department',
      'RTI Chandigarh AYUSH Department',
      'RTI Chandigarh Food, Civil Supplies & Consumer Affairs Department',
    ],
  },
  {
    category: 'RTI Chandigarh Infrastructure & Development',
    items: [
      'RTI Chandigarh Public Works (R&B) Department',
      'RTI Chandigarh Housing & Urban Development Department',
      'RTI Chandigarh Transport Department',
      'RTI Chandigarh Power Development Department',
      'RTI Chandigarh Jal Shakti Department',
      'RTI Chandigarh Rural Development Department',
      'RTI Chandigarh Panchayati Raj Department',
    ],
  },
  {
    category: 'RTI Chandigarh Agriculture & Rural Economy',
    items: [
      'RTI Chandigarh Agriculture Production & Farmer Welfare Department',
      'RTI Chandigarh Horticulture Department',
      'RTI Chandigarh Animal & Sheep Husbandry Department',
      'RTI Chandigarh Cooperative Department',
      'RTI Chandigarh Fisheries Department',
    ],
  },
  {
    category: 'RTI Chandigarh Industries, Commerce & Tourism',
    items: [
      'RTI Chandigarh Industries & Commerce Department',
      'RTI Chandigarh Handloom & Handicrafts Department',
      'RTI Chandigarh Tourism Department',
      'RTI Chandigarh Geology & Mining Department',
    ],
  },
  {
    category: 'RTI Chandigarh Environment & Forest',
    items: [
      'RTI Chandigarh Forest, Ecology & Environment Department',
      'RTI Chandigarh Wildlife Protection Department',
    ],
  },
  {
    category: 'RTI Chandigarh Social Welfare & Employment',
    items: [
      'RTI Chandigarh Social Welfare Department',
      'RTI Chandigarh Labour & Employment Department',
      'RTI Chandigarh Tribal Affairs Department',
      'RTI Chandigarh Backward Classes & Minorities Department',
    ],
  },
  {
    category: 'RTI Chandigarh Information Technology & Culture',
    items: [
      'RTI Chandigarh Information Technology Department',
      'RTI Chandigarh e-Governance Department',
      'RTI Chandigarh Information & Public Relations Department',
      'RTI Chandigarh Culture Department',
      'RTI Chandigarh Archives, Archaeology & Museums Department',
    ],
  },
];

// Export for Rajasthan (using Jammu and Kashmir structure for now)
export const rajasthanDepartments: DepartmentSection[] = jammuAndKashmirDepartments;

