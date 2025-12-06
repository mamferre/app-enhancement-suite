import { DEFAULT_MATERIALS, DEFAULT_TASKS } from './constants';
import { CATEGORY_TO_CSI } from './csiDivisions';

export interface ValidationIssue {
  type: 'missing' | 'invalid' | 'mismatch';
  entity: 'material' | 'task';
  id: string;
  name: string;
  category: string;
  csiCode?: string;
  expectedDivision?: string;
  message: string;
}

export interface ValidationReport {
  isValid: boolean;
  totalMaterials: number;
  totalTasks: number;
  materialsWithCsi: number;
  tasksWithCsi: number;
  issues: ValidationIssue[];
  summary: string;
}

// Check if a CSI code format is valid (XX XX XX pattern)
const isValidCsiFormat = (code: string): boolean => {
  const pattern = /^\d{2}(\s\d{2}){0,2}$/;
  return pattern.test(code);
};

// Valid CSI division codes (01-49 per CSI MasterFormat)
const isValidCsiDivision = (code: string): boolean => {
  const divisionCode = parseInt(code.substring(0, 2), 10);
  return divisionCode >= 1 && divisionCode <= 49;
};

// Related CSI divisions that are acceptable for cross-category items
// These represent valid BCIS/CSI relationships where items may be coded
// by their specific function rather than general category
const RELATED_DIVISIONS: Record<string, string[]> = {
  // Flooring items may include tiles (09), wood (06), concrete (03)
  flooring: ['09', '06', '03', '02'],
  // Tile items may be in flooring or wall finishes
  tile: ['09', '07'],
  // Electrical items may include HVAC (23), security (28), comms (27)
  electrical: ['26', '27', '28', '23'],
  lighting: ['26', '01', '23'],
  // Plumbing may include heating (23), fixtures (22)
  plumbing: ['22', '23'],
  bathroom: ['22', '23', '09', '12', '02'],
  // Kitchen includes casework (12), plumbing (22), electrical (26)
  kitchen: ['12', '22', '26', '09', '02'],
  // External works includes earthwork (31), paving (32), utilities (33), wood (06)
  external: ['32', '31', '33', '06', '03'],
  // HVAC includes heating, ventilation, plumbing connections
  hvac: ['23', '22'],
  // General/structural includes multiple divisions
  general: ['03', '04', '05', '06', '09', '01'],
  // Windows & doors includes openings (08), wood (06), hardware
  windows: ['08', '06', '07'],
  // Roofing includes moisture protection, flashing, drainage
  roofing: ['07'],
  // Insulation includes thermal protection and acoustic
  insulation: ['07', '09'],
  // Carpentry includes wood and plastics, openings
  carpentry: ['06', '08'],
  // Demolition
  demolition: ['02'],
  // Plastering/masonry
  plastering: ['09'],
  masonry: ['04', '03'],
  // Security
  security: ['28', '08', '26'],
  // Certification/preliminaries
  certification: ['01'],
  // Groundwork
  groundwork: ['31', '33'],
};

// Check if CSI code is acceptable for the given category
const isAcceptableCsiForCategory = (category: string, csiCode: string): boolean => {
  const divisionCode = csiCode.substring(0, 2);
  const categoryLower = category.toLowerCase();
  
  // Check if division is in the related divisions for this category
  const relatedDivs = RELATED_DIVISIONS[categoryLower];
  if (relatedDivs && relatedDivs.includes(divisionCode)) {
    return true;
  }
  
  // Check against primary category mapping
  const expectedDivision = CATEGORY_TO_CSI[categoryLower as keyof typeof CATEGORY_TO_CSI];
  if (expectedDivision && csiCode.startsWith(expectedDivision.substring(0, 2))) {
    return true;
  }
  
  return false;
};

export const validateCsiAssignments = (): ValidationReport => {
  const issues: ValidationIssue[] = [];
  
  let materialsWithCsi = 0;
  let tasksWithCsi = 0;

  // Validate Materials
  DEFAULT_MATERIALS.forEach(material => {
    if (!material.csiCode) {
      issues.push({
        type: 'missing',
        entity: 'material',
        id: material.id,
        name: material.name,
        category: material.category,
        message: `Material "${material.name}" (${material.id}) is missing csiCode`
      });
    } else {
      materialsWithCsi++;
      
      // Check format
      if (!isValidCsiFormat(material.csiCode)) {
        issues.push({
          type: 'invalid',
          entity: 'material',
          id: material.id,
          name: material.name,
          category: material.category,
          csiCode: material.csiCode,
          message: `Material "${material.name}" has invalid CSI format: ${material.csiCode}`
        });
      } else if (!isValidCsiDivision(material.csiCode)) {
        issues.push({
          type: 'invalid',
          entity: 'material',
          id: material.id,
          name: material.name,
          category: material.category,
          csiCode: material.csiCode,
          message: `Material "${material.name}" has invalid CSI division: ${material.csiCode}`
        });
      } else if (!isAcceptableCsiForCategory(material.category, material.csiCode)) {
        const expectedDivision = CATEGORY_TO_CSI[material.category as keyof typeof CATEGORY_TO_CSI];
        issues.push({
          type: 'mismatch',
          entity: 'material',
          id: material.id,
          name: material.name,
          category: material.category,
          csiCode: material.csiCode,
          expectedDivision,
          message: `Material "${material.name}" (category: ${material.category}) has CSI ${material.csiCode} - review if appropriate`
        });
      }
    }
  });

  // Validate Tasks
  DEFAULT_TASKS.forEach(task => {
    if (!task.csiCode) {
      issues.push({
        type: 'missing',
        entity: 'task',
        id: task.id,
        name: task.name,
        category: task.category,
        message: `Task "${task.name}" (${task.id}) is missing csiCode`
      });
    } else {
      tasksWithCsi++;
      
      // Check format
      if (!isValidCsiFormat(task.csiCode)) {
        issues.push({
          type: 'invalid',
          entity: 'task',
          id: task.id,
          name: task.name,
          category: task.category,
          csiCode: task.csiCode,
          message: `Task "${task.name}" has invalid CSI format: ${task.csiCode}`
        });
      } else if (!isValidCsiDivision(task.csiCode)) {
        issues.push({
          type: 'invalid',
          entity: 'task',
          id: task.id,
          name: task.name,
          category: task.category,
          csiCode: task.csiCode,
          message: `Task "${task.name}" has invalid CSI division: ${task.csiCode}`
        });
      } else if (!isAcceptableCsiForCategory(task.category, task.csiCode)) {
        const expectedDivision = CATEGORY_TO_CSI[task.category as keyof typeof CATEGORY_TO_CSI];
        issues.push({
          type: 'mismatch',
          entity: 'task',
          id: task.id,
          name: task.name,
          category: task.category,
          csiCode: task.csiCode,
          expectedDivision,
          message: `Task "${task.name}" (category: ${task.category}) has CSI ${task.csiCode} - review if appropriate`
        });
      }
    }
  });

  const totalMaterials = DEFAULT_MATERIALS.length;
  const totalTasks = DEFAULT_TASKS.length;
  const isValid = issues.length === 0;

  const missingCount = issues.filter(i => i.type === 'missing').length;
  const invalidCount = issues.filter(i => i.type === 'invalid').length;
  const mismatchCount = issues.filter(i => i.type === 'mismatch').length;

  const summary = isValid 
    ? `✓ All ${totalMaterials} materials and ${totalTasks} tasks have valid CSI codes`
    : `Found ${issues.length} issues: ${missingCount} missing, ${invalidCount} invalid format, ${mismatchCount} require review`;

  return {
    isValid,
    totalMaterials,
    totalTasks,
    materialsWithCsi,
    tasksWithCsi,
    issues,
    summary
  };
};

// Console logging utility for development
export const logValidationReport = (): void => {
  const report = validateCsiAssignments();
  
  console.group('🔍 CSI Code Validation Report');
  console.log(`Materials: ${report.materialsWithCsi}/${report.totalMaterials} have CSI codes`);
  console.log(`Tasks: ${report.tasksWithCsi}/${report.totalTasks} have CSI codes`);
  console.log(`Status: ${report.isValid ? '✅ Valid' : '❌ Issues Found'}`);
  console.log(report.summary);
  
  if (report.issues.length > 0) {
    console.group('Issues by Type');
    
    const missing = report.issues.filter(i => i.type === 'missing');
    const invalid = report.issues.filter(i => i.type === 'invalid');
    const mismatch = report.issues.filter(i => i.type === 'mismatch');
    
    if (missing.length > 0) {
      console.group(`Missing CSI Codes (${missing.length})`);
      missing.forEach(i => console.warn(`${i.entity}: ${i.name} [${i.id}] - ${i.category}`));
      console.groupEnd();
    }
    
    if (invalid.length > 0) {
      console.group(`Invalid Format (${invalid.length})`);
      invalid.forEach(i => console.error(`${i.entity}: ${i.name} - ${i.csiCode}`));
      console.groupEnd();
    }
    
    if (mismatch.length > 0) {
      console.group(`Category Review Required (${mismatch.length})`);
      mismatch.forEach(i => console.warn(`${i.entity}: ${i.name} - has ${i.csiCode}, category expects ${i.expectedDivision}`));
      console.groupEnd();
    }
    
    console.groupEnd();
  }
  
  console.groupEnd();
};

// Run validation immediately when module loads (development only)
if (import.meta.env.DEV) {
  logValidationReport();
}
