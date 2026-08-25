// Auth session utilities - stubbed for MVP demo mode
// Re-enable with real NextAuth when authentication is needed

export async function getSession() {
  // Return mock session for MVP demo
  return {
    user: {
      id: 'demo-user',
      email: 'sarah@acme.inc',
      firstName: 'Sarah',
      lastName: 'Wilson',
      role: 'RECRUITER' as const,
      organizationId: 'demo-org',
      organizationName: 'Acme Inc.',
    },
  };
}

export async function requireAuth() {
  return getSession();
}

export async function requireRole(..._roles: string[]) {
  return getSession();
}

export async function requireOrganization() {
  return getSession();
}

export function isCompanyRole(role: string): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER', 'INTERVIEWER'].includes(role);
}

export function isCandidateRole(role: string): boolean {
  return role === 'CANDIDATE';
}

export function canManageJobs(role: string): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canManageCandidates(role: string): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canMakeHiringDecisions(role: string): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canViewInsights(role: string): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canManageAssessments(role: string): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canSubmitFeedback(role: string): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER', 'INTERVIEWER'].includes(role);
}
