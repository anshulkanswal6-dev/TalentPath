import { PrismaClient, UserRole } from '@prisma/client';
import { hash } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // 1. Create Demo Organization
  const org = await prisma.organization.upsert({
    where: { slug: 'acme-inc' },
    update: {},
    create: {
      name: 'Acme Inc.',
      slug: 'acme-inc',
      industry: 'Technology',
      size: '100-500',
    },
  });

  const passwordHash = await hash('password123', 10);

  // 2. Create Users
  const recruiter = await prisma.user.upsert({
    where: { email: 'sarah@acme.inc' },
    update: {},
    create: {
      email: 'sarah@acme.inc',
      passwordHash,
      firstName: 'Sarah',
      lastName: 'Jenkins',
      role: UserRole.RECRUITER,
      organizationMemberships: {
        create: {
          organizationId: org.id,
          role: UserRole.RECRUITER,
          isDefault: true,
        },
      },
    },
  });

  const hiringManager = await prisma.user.upsert({
    where: { email: 'david@acme.inc' },
    update: {},
    create: {
      email: 'david@acme.inc',
      passwordHash,
      firstName: 'David',
      lastName: 'Chen',
      role: UserRole.HIRING_MANAGER,
      organizationMemberships: {
        create: {
          organizationId: org.id,
          role: UserRole.HIRING_MANAGER,
          isDefault: true,
        },
      },
    },
  });

  const candidateUser = await prisma.user.upsert({
    where: { email: 'alex@example.com' },
    update: {},
    create: {
      email: 'alex@example.com',
      passwordHash,
      firstName: 'Alex',
      lastName: 'Rivera',
      role: UserRole.CANDIDATE,
    },
  });

  // 3. Create Candidate Profile
  const candidate = await prisma.candidate.upsert({
    where: {
      email_organizationId: {
        email: 'alex@example.com',
        organizationId: org.id,
      },
    },
    update: {},
    create: {
      userId: candidateUser.id,
      organizationId: org.id,
      email: 'alex@example.com',
      firstName: 'Alex',
      lastName: 'Rivera',
      currentRole: 'Backend Engineer',
      yearsExperience: 4,
      skills: {
        create: [
          { skill: 'Python', proficiency: 'ADVANCED', yearsOfExp: 4 },
          { skill: 'PostgreSQL', proficiency: 'INTERMEDIATE', yearsOfExp: 3 },
          { skill: 'AWS', proficiency: 'INTERMEDIATE', yearsOfExp: 2 },
        ],
      },
    },
  });

  // 4. Create Job
  const job = await prisma.job.create({
    data: {
      organizationId: org.id,
      title: 'Senior Backend Engineer',
      department: 'Engineering',
      location: 'Remote',
      status: 'PUBLISHED',
      description: 'Looking for a senior engineer to build distributed systems.',
      responsibilities: ['Architect scalable systems', 'Mentor juniors'],
      skills: {
        create: [
          { skill: 'Python', isRequired: true, weight: 5 },
          { skill: 'PostgreSQL', isRequired: true, weight: 4 },
          { skill: 'AWS', isRequired: false, weight: 3 },
          { skill: 'Distributed Systems', isRequired: true, weight: 5 },
        ],
      },
    },
  });

  // 5. Create Application
  await prisma.application.create({
    data: {
      candidateId: candidate.id,
      jobId: job.id,
      stage: 'ASSESSMENT',
      recruiterId: recruiter.id,
      score: 85,
    },
  });

  console.log('Seed completed successfully.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
