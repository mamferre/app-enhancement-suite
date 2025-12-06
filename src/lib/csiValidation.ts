import { DEFAULT_MATERIALS, DEFAULT_TASKS } from './constants';
import { CSI_DIVISIONS, CATEGORY_TO_CSI } from './csiDivisions';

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

// Extract valid CSI division prefixes from CSI_DIVISIONS
const getValidCsiPrefixes = (): string[] => {
  const prefixes: string[] = [];
  CSI_DIVISIONS.forEach(division => {
    prefixes.push(division.code);
    division.subDivisions?.forEach(sub => {
      prefixes.push(sub.code);
    });
  });
  return prefixes;
};

// Check if a CSI code format is valid (XX XX XX pattern)
const isValidCsiFormat = (code: string): boolean => {
  const pattern = /^\d{2}(\s\d{2}){0,2}$/;
  return pattern.test(code);
};

// Check if CSI code matches category expectation
const getCsiDivisionForCategory = (category: string): string | undefined => {
  return CATEGORY_TO_CSI[category as keyof typeof CATEGORY_TO_CSI];
};

export const validateCsiAssignments = (): ValidationReport => {
  const issues: ValidationIssue[] = [];
  const validPrefixes = getValidCsiPrefixes();
  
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
      }
      
      // Check category alignment
      const expectedDivision = getCsiDivisionForCategory(material.category);
      if (expectedDivision && !material.csiCode.startsWith(expectedDivision.substring(0, 2))) {
        issues.push({
          type: 'mismatch',
          entity: 'material',
          id: material.id,
          name: material.name,
          category: material.category,
          csiCode: material.csiCode,
          expectedDivision,
          message: `Material "${material.name}" (category: ${material.category}) has CSI ${material.csiCode} but expected division ${expectedDivision}`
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
      }
      
      // Check category alignment
      const expectedDivision = getCsiDivisionForCategory(task.category);
      if (expectedDivision && !task.csiCode.startsWith(expectedDivision.substring(0, 2))) {
        issues.push({
          type: 'mismatch',
          entity: 'task',
          id: task.id,
          name: task.name,
          category: task.category,
          csiCode: task.csiCode,
          expectedDivision,
          message: `Task "${task.name}" (category: ${task.category}) has CSI ${task.csiCode} but expected division ${expectedDivision}`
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
    : `Found ${issues.length} issues: ${missingCount} missing, ${invalidCount} invalid format, ${mismatchCount} category mismatches`;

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
      console.group(`Category Mismatches (${mismatch.length})`);
      mismatch.forEach(i => console.warn(`${i.entity}: ${i.name} - has ${i.csiCode}, expected ${i.expectedDivision}`));
      console.groupEnd();
    }
    
    console.groupEnd();
  }
  
  console.groupEnd();
};
