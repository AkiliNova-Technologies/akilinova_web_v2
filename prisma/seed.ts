import {
  AuthProvider,
  PermissionAction,
  UserRole,
  UserStatus,
} from "@prisma/client";
import bcrypt from "bcryptjs";

import { prisma } from "../lib/prisma";

const permissions = [
  ["Dashboard View", "dashboard.view", "dashboard", PermissionAction.READ],

  ["Users View", "users.view", "users", PermissionAction.READ],
  ["Users Create", "users.create", "users", PermissionAction.CREATE],
  ["Users Update", "users.update", "users", PermissionAction.UPDATE],
  ["Users Delete", "users.delete", "users", PermissionAction.DELETE],
  ["Users Manage", "users.manage", "users", PermissionAction.MANAGE],

  ["Team View", "team.view", "team", PermissionAction.READ],
  ["Team Create", "team.create", "team", PermissionAction.CREATE],
  ["Team Update", "team.update", "team", PermissionAction.UPDATE],
  ["Team Delete", "team.delete", "team", PermissionAction.DELETE],
  ["Team Manage", "team.manage", "team", PermissionAction.MANAGE],

  ["Calendar View", "calendar.view", "calendar", PermissionAction.READ],
  ["Calendar Create", "calendar.create", "calendar", PermissionAction.CREATE],
  ["Calendar Update", "calendar.update", "calendar", PermissionAction.UPDATE],
  ["Calendar Delete", "calendar.delete", "calendar", PermissionAction.DELETE],
  ["Calendar Manage", "calendar.manage", "calendar", PermissionAction.MANAGE],

  [
    "Notifications View",
    "notifications.view",
    "notifications",
    PermissionAction.READ,
  ],
  [
    "Notifications Manage",
    "notifications.manage",
    "notifications",
    PermissionAction.MANAGE,
  ],

  ["CMS View", "cms.view", "cms", PermissionAction.READ],
  ["CMS Create", "cms.create", "cms", PermissionAction.CREATE],
  ["CMS Update", "cms.update", "cms", PermissionAction.UPDATE],
  ["CMS Delete", "cms.delete", "cms", PermissionAction.DELETE],
  ["CMS Manage", "cms.manage", "cms", PermissionAction.MANAGE],

  ["Media View", "media.view", "media", PermissionAction.READ],
  ["Media Upload", "media.upload", "media", PermissionAction.CREATE],
  ["Media Update", "media.update", "media", PermissionAction.UPDATE],
  ["Media Delete", "media.delete", "media", PermissionAction.DELETE],
  ["Media Manage", "media.manage", "media", PermissionAction.MANAGE],

  ["Blogs View", "blogs.view", "blogs", PermissionAction.READ],
  ["Blogs Create", "blogs.create", "blogs", PermissionAction.CREATE],
  ["Blogs Update", "blogs.update", "blogs", PermissionAction.UPDATE],
  ["Blogs Delete", "blogs.delete", "blogs", PermissionAction.DELETE],
  ["Blogs Manage", "blogs.manage", "blogs", PermissionAction.MANAGE],

  [
    "Blog Categories View",
    "blog-categories.view",
    "blog-categories",
    PermissionAction.READ,
  ],
  [
    "Blog Categories Create",
    "blog-categories.create",
    "blog-categories",
    PermissionAction.CREATE,
  ],
  [
    "Blog Categories Update",
    "blog-categories.update",
    "blog-categories",
    PermissionAction.UPDATE,
  ],
  [
    "Blog Categories Delete",
    "blog-categories.delete",
    "blog-categories",
    PermissionAction.DELETE,
  ],
  [
    "Blog Categories Manage",
    "blog-categories.manage",
    "blog-categories",
    PermissionAction.MANAGE,
  ],

  ["Leads View", "leads.view", "crm", PermissionAction.READ],
  ["Leads Create", "leads.create", "crm", PermissionAction.CREATE],
  ["Leads Update", "leads.update", "crm", PermissionAction.UPDATE],
  ["Leads Delete", "leads.delete", "crm", PermissionAction.DELETE],
  ["Leads Manage", "leads.manage", "crm", PermissionAction.MANAGE],

  ["Clients View", "clients.view", "crm", PermissionAction.READ],
  ["Clients Create", "clients.create", "crm", PermissionAction.CREATE],
  ["Clients Update", "clients.update", "crm", PermissionAction.UPDATE],
  ["Clients Delete", "clients.delete", "crm", PermissionAction.DELETE],
  ["Clients Manage", "clients.manage", "crm", PermissionAction.MANAGE],

  ["CRM Messages View", "crm-messages.view", "crm", PermissionAction.READ],
  [
    "CRM Messages Create",
    "crm-messages.create",
    "crm",
    PermissionAction.CREATE,
  ],
  [
    "CRM Messages Update",
    "crm-messages.update",
    "crm",
    PermissionAction.UPDATE,
  ],
  [
    "CRM Messages Delete",
    "crm-messages.delete",
    "crm",
    PermissionAction.DELETE,
  ],
  [
    "CRM Messages Manage",
    "crm-messages.manage",
    "crm",
    PermissionAction.MANAGE,
  ],

  ["Settings View", "settings.view", "settings", PermissionAction.READ],
  ["Settings Update", "settings.update", "settings", PermissionAction.UPDATE],
  ["Settings Manage", "settings.manage", "settings", PermissionAction.MANAGE],
] as const;

async function seedPermissions() {
  for (const [name, code, module, action] of permissions) {
    await prisma.permission.upsert({
      where: { code },
      update: {
        name,
        module,
        action,
      },
      create: {
        name,
        code,
        module,
        action,
      },
    });
  }
}

const departments = [
  {
    name: "Executive & Strategy",
    slug: "executive-strategy",
    description:
      "Leads company vision, strategy, partnerships, investor relations, and major business decisions.",
    color: "blue",
    icon: "BriefcaseBusiness",
  },
  {
    name: "Product & Innovation",
    slug: "product-innovation",
    description:
      "Handles product research, roadmaps, feature planning, user feedback, and new product validation.",
    color: "violet",
    icon: "Lightbulb",
  },
  {
    name: "Engineering & Technology",
    slug: "engineering-technology",
    description:
      "Builds, secures, tests, deploys, and maintains software products and technical infrastructure.",
    color: "emerald",
    icon: "Code2",
  },
  {
    name: "Design & User Experience",
    slug: "design-user-experience",
    description:
      "Creates user interfaces, user experiences, design systems, brand visuals, and product prototypes.",
    color: "pink",
    icon: "Palette",
  },
  {
    name: "Sales & Business Development",
    slug: "sales-business-development",
    description:
      "Handles lead generation, client acquisition, proposals, deal closing, and strategic partnerships.",
    color: "orange",
    icon: "Handshake",
  },
  {
    name: "Marketing & Communications",
    slug: "marketing-communications",
    description:
      "Manages brand visibility, social media, content, SEO, campaigns, and public communication.",
    color: "cyan",
    icon: "Megaphone",
  },
  {
    name: "Finance & Administration",
    slug: "finance-administration",
    description:
      "Manages budgeting, accounting, payroll, procurement, reporting, and administrative operations.",
    color: "amber",
    icon: "WalletCards",
  },
  {
    name: "Customer Success & Support",
    slug: "customer-success-support",
    description:
      "Supports clients through onboarding, training, issue resolution, retention, and relationship management.",
    color: "green",
    icon: "Headphones",
  },
  {
    name: "Human Resources",
    slug: "human-resources",
    description:
      "Handles recruitment, staff welfare, performance management, company culture, and internal policies.",
    color: "rose",
    icon: "Users",
  },
  {
    name: "Legal & Compliance",
    slug: "legal-compliance",
    description:
      "Protects the company through contracts, compliance, intellectual property, and governance support.",
    color: "slate",
    icon: "Scale",
  },
  {
    name: "Venture Studio",
    slug: "venture-studio",
    description:
      "Incubates and supports new startups, product ventures, internal companies, and long-term innovation projects.",
    color: "purple",
    icon: "Rocket",
  },
  {
    name: "Research & Emerging Technologies",
    slug: "research-emerging-technologies",
    description:
      "Explores AI, automation, telecom, infrastructure, and future technology opportunities for the company.",
    color: "indigo",
    icon: "BrainCircuit",
  },
] as const;

async function seedDepartments() {
  for (const department of departments) {
    await prisma.department.upsert({
      where: { slug: department.slug },
      update: department,
      create: department,
    });
  }
}

const settings = [
  // Company
  {
    key: "company.name",
    group: "company",
    value: "AkiliNova Technologies",
  },
  {
    key: "company.legalName",
    group: "company",
    value: "AkiliNova Technologies",
  },
  {
    key: "company.email",
    group: "company",
    value: "info@akilinovatechnologies.com",
  },
  {
    key: "company.phone",
    group: "company",
    value: "+256789874647",
  },
  {
    key: "company.website",
    group: "company",
    value: "https://akilinovatech.com",
  },
  {
    key: "company.address",
    group: "company",
    value: "Kampala, Uganda",
  },
  {
    key: "company.description",
    group: "company",
    value:
      "AkiliNova Technologies builds digital systems, platforms, and software products for businesses and institutions.",
  },

  // Branding
  {
    key: "branding.logoUrl",
    group: "branding",
    value: "",
  },
  {
    key: "branding.faviconUrl",
    group: "branding",
    value: "",
  },
  {
    key: "branding.primaryColor",
    group: "branding",
    value: "#0f172a",
  },
  {
    key: "branding.secondaryColor",
    group: "branding",
    value: "#64748b",
  },
  {
    key: "branding.accentColor",
    group: "branding",
    value: "#2563eb",
  },

  // Security
  {
    key: "security.requireEmailVerification",
    group: "security",
    value: true,
  },
  {
    key: "security.allowGoogleAuth",
    group: "security",
    value: true,
  },
  {
    key: "security.allowCredentialsLogin",
    group: "security",
    value: true,
  },
  {
    key: "security.sessionDurationDays",
    group: "security",
    value: 7,
  },
  {
    key: "security.maxLoginAttempts",
    group: "security",
    value: 5,
  },

  // Integrations
  {
    key: "integrations.googleAnalyticsEnabled",
    group: "integrations",
    value: false,
  },
  {
    key: "integrations.googleAnalyticsId",
    group: "integrations",
    value: "",
  },
  {
    key: "integrations.firebaseEnabled",
    group: "integrations",
    value: true,
  },
  {
    key: "integrations.emailProvider",
    group: "integrations",
    value: "",
  },
  {
    key: "integrations.smtpHost",
    group: "integrations",
    value: "",
  },
  {
    key: "integrations.smtpPort",
    group: "integrations",
    value: 587,
  },
  {
    key: "integrations.smtpUser",
    group: "integrations",
    value: "",
  },

  // System
  {
    key: "system.maintenanceMode",
    group: "system",
    value: false,
  },
  {
    key: "system.maintenanceMessage",
    group: "system",
    value: "",
  },
  {
    key: "system.defaultTimezone",
    group: "system",
    value: "Africa/Kampala",
  },
  {
    key: "system.defaultCurrency",
    group: "system",
    value: "UGX",
  },
  {
    key: "system.recordsPerPage",
    group: "system",
    value: 10,
  },
  {
    key: "system.enableActivityLogs",
    group: "system",
    value: true,
  },
] as const;

async function seedSettings() {
  for (const setting of settings) {
    await prisma.setting.upsert({
      where: { key: setting.key },
      update: {
        group: setting.group,
        value: setting.value,
      },
      create: setting,
    });
  }
}

const blogCategories = [
  {
    name: "Web Development",
    slug: "web-development",
  },
  {
    name: "Business Strategy",
    slug: "business-strategy",
  },
  {
    name: "Digital Transformation",
    slug: "digital-transformation",
  },
  {
    name: "Software Engineering",
    slug: "software-engineering",
  },
  {
    name: "Artificial Intelligence",
    slug: "artificial-intelligence",
  },
  {
    name: "Cloud & Infrastructure",
    slug: "cloud-infrastructure",
  },
  {
    name: "Startups & Innovation",
    slug: "startups-innovation",
  },
  {
    name: "Cybersecurity",
    slug: "cybersecurity",
  },
] as const;

async function seedBlogCategories() {
  for (const category of blogCategories) {
    await prisma.blogCategory.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }
}

async function main() {
  const passwordHash = await bcrypt.hash("AkiliNova@2026", 10);

  const admin = await prisma.user.upsert({
    where: {
      email: "albertwatbin@gmail.com",
    },
    update: {
      name: "Albert Watbin",
      passwordHash,
      role: UserRole.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
      provider: AuthProvider.CREDENTIALS,
      emailVerified: true,
    },
    create: {
      name: "Albert Watbin",
      email: "albertwatbin@gmail.com",
      passwordHash,
      role: UserRole.SUPER_ADMIN,
      status: UserStatus.ACTIVE,
      provider: AuthProvider.CREDENTIALS,
      emailVerified: true,
    },
  });

  await seedPermissions();
  await seedDepartments();
  await seedSettings();
  await seedBlogCategories();

  const permissions = await prisma.permission.findMany({
    select: { id: true },
  });

  await prisma.rolePermission.createMany({
    data: permissions.map((permission) => ({
      role: UserRole.SUPER_ADMIN,
      permissionId: permission.id,
    })),
    skipDuplicates: true,
  });

  const executiveDepartment = await prisma.department.findUnique({
    where: { slug: "executive-strategy" },
    select: { id: true },
  });

  if (executiveDepartment) {
    await prisma.user.update({
      where: { id: admin.id },
      data: {
        departmentId: executiveDepartment.id,
      },
    });
  }

  const existingNotifications = await prisma.notification.count();

  if (existingNotifications === 0) {
    await prisma.notification.createMany({
      data: [
        {
          title: "Welcome to AkiliNova CMS",
          message:
            "Your administration workspace has been initialized successfully.",
          type: "SYSTEM",
          priority: "NORMAL",
          userId: admin.id,
        },
        {
          title: "Calendar module completed",
          message:
            "The calendar and appointments module is now fully integrated.",
          type: "SUCCESS",
          priority: "LOW",
          read: true,
          userId: admin.id,
        },
        {
          title: "Upcoming strategy meeting",
          message:
            "Project strategy review is scheduled for tomorrow at 10:00 AM.",
          type: "EVENT",
          priority: "HIGH",
          userId: admin.id,
        },
        {
          title: "New appointment request",
          message: "A client has submitted a consultation appointment request.",
          type: "APPOINTMENT",
          priority: "URGENT",
          userId: admin.id,
        },
        {
          title: "System security notice",
          message:
            "Remember to enable two-factor authentication for all administrators.",
          type: "WARNING",
          priority: "HIGH",
          userId: admin.id,
        },
        {
          title: "Media optimization complete",
          message:
            "Image optimization jobs completed successfully for uploaded assets.",
          type: "ACTIVITY",
          priority: "LOW",
          read: true,
          userId: admin.id,
        },
      ],
    });
  }

  console.log("Seed completed successfully");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
