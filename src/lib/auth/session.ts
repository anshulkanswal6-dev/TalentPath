import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import { redirect } from 'next/navigation';
import type { UserRole } from '@prisma/client';

export async function getSession() {
  return await getServerSession(authOptions);
}

export async function requireAuth() {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }
  return session;
}

export async function requireRole(...roles: UserRole[]) {
  const session = await requireAuth();
  if (!roles.includes(session.user.role)) {
    redirect('/unauthorized');
  }
  return session;
}

export async function requireOrganization() {
  const session = await requireAuth();
  if (!session.user.organizationId) {
    redirect('/login');
  }
  return session;
}

export function isCompanyRole(role: UserRole): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER', 'INTERVIEWER'].includes(role);
}

export function isCandidateRole(role: UserRole): boolean {
  return role === 'CANDIDATE';
}

export function canManageJobs(role: UserRole): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canManageCandidates(role: UserRole): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canMakeHiringDecisions(role: UserRole): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canViewInsights(role: UserRole): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canManageAssessments(role: UserRole): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER'].includes(role);
}

export function canSubmitFeedback(role: UserRole): boolean {
  return ['SUPER_ADMIN', 'COMPANY_ADMIN', 'RECRUITER', 'HIRING_MANAGER', 'INTERVIEWER'].includes(role);
}
