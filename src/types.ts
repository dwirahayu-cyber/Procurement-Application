export type AuditCategory = 'WEAK' | 'SATISFACTORY' | 'GOOD';

export type SubDomain = 
  | 'Sourcing & Tender' 
  | 'Direct Selection & Appointment' 
  | 'Vendor Legality & Licensing' 
  | 'Cost Management & Savings' 
  | 'Contract & Surrogate Governance' 
  | 'QHSE & Compliance (RK3L/RKPLH)';

export interface AuditParameter {
  id: number;
  itemCode: string;
  name: string;
  subDomain: SubDomain;
  status: AuditCategory;
  populationSize?: number;
  sampleSize?: number;
  findingRate?: string;
  description: string;
  keyFindings?: string[];
  recommendations?: string[];
  followUpStatus: 'CLOSED' | 'OPEN' | 'IN_PROGRESS';
  lastAuditStatus?: string;
}

export interface VendorFinding {
  id: string;
  vendorName: string;
  auditSection: '20.A (RKPLH)' | '20.B (RK3L)';
  riskLevel: 'HIGH_RISK_A' | 'HIGH_RISK_B1' | 'STANDARD_RKPLH';
  registeredKbli: string;
  actualWorkScope: string;
  issueDescription: string;
  missingLicenses: string[];
  recommendedAction: string;
  vendorStatus: 'PERMIT_MISMATCH' | 'MISSING_LICENSE' | 'NAME_CHANGE_PENDING' | 'REMEDIATION_IN_PROGRESS' | 'RESOLVED';
  responsibleParty: string;
}

export interface ActionPlanItem {
  id: string;
  pillarNumber: number;
  title: string;
  category: 'PRE_SOURCING' | 'VENDOR_CLEANUP' | 'DIGITALIZATION' | 'SIPM_AUDIT';
  targetAudience: string; // e.g. Category Specialist (CS), SIPM Team, IT Systems
  description: string;
  owner: string;
  deadline: string;
  progress: number; // 0 to 100
  priority: 'HIGH' | 'CRITICAL' | 'MEDIUM';
  status: 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED';
  deliverables: string[];
}

export interface AuditKPIs {
  totalParameters: number;
  goodCount: number;
  satisfactoryCount: number;
  weakCount: number;
  complianceRate: number; // 95.5%
  rkplhSampleSize: number;
  rkplhMismatchRate: number; // 10%
  rk3lHighRiskSampleSize: number;
  rk3lMismatchRate: number; // 55%
}
