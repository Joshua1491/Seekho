import {
  PrismaClient,
  CourseLevel,
  Language,
  VideoProvider,
  UserRole,
  BannerPosition,
} from "@prisma/client";
import { faker } from "@faker-js/faker";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Users
  const admin = await prisma.user.upsert({
    where: { email: "admin@example.com" },
    update: {},
    create: { email: "admin@example.com", name: "Admin", role: UserRole.admin },
  });

  // Topics
  const topicsData = [
    { slug: "govt-schemes", title: "Govt Schemes" },
    { slug: "banking-loans", title: "Banking & Loans" },
    { slug: "msme", title: "MSME" },
    { slug: "taxes", title: "Taxes" },
    { slug: "personal-finance", title: "Personal Finance" },
    { slug: "careers", title: "Careers" },
    { slug: "legal-basics", title: "Legal Basics" },
    { slug: "tech-for-daily-life", title: "Tech for Daily Life" },
  ];
  const topics = await Promise.all(
    topicsData.map((t) =>
      prisma.topic.upsert({ where: { slug: t.slug }, update: {}, create: { ...t } }),
    ),
  );

  // Creators
  const creators = await Promise.all(
    Array.from({ length: 12 }).map((_, i) =>
      prisma.creator.create({
        data: {
          slug: `creator-${i + 1}`,
          name: faker.person.fullName(),
          bio: faker.lorem.sentences({ min: 1, max: 3 }),
          avatarUrl: `https://i.pravatar.cc/150?img=${i + 1}`,
          socials: { twitter: `https://x.com/user${i + 1}` },
        },
      }),
    ),
  );

  // Tags
  const tags = await Promise.all(
    ["loan", "tax", "scheme", "msme", "startup", "banking", "credit", "insurance"].map((t) =>
      prisma.tag.upsert({ where: { slug: t }, update: {}, create: { slug: t, title: t } }),
    ),
  );

  // Banners
  await prisma.banner.createMany({
    data: [
      {
        title: "Learn practical finance, fast",
        ctaLabel: "Explore",
        ctaHref: "/explore",
        image: "/placeholder/banner-1.jpg",
        isActive: true,
        position: BannerPosition.hero,
      },
      {
        title: "New this week",
        ctaLabel: "See new",
        ctaHref: "/explore?sort=new",
        image: "/placeholder/banner-2.jpg",
        isActive: true,
        position: BannerPosition.mid,
      },
    ],
    skipDuplicates: true,
  });

  // Courses, Modules, Lessons
  for (let c = 1; c <= 20; c++) {
    const course = await prisma.course.create({
      data: {
        slug: `course-${c}`,
        title: faker.lorem.words({ min: 3, max: 6 }),
        subtitle: faker.lorem.sentence(),
        description: faker.lorem.paragraphs({ min: 1, max: 2 }).join("\n\n"),
        heroImage: `https://picsum.photos/seed/course${c}/1200/600`,
        level: [CourseLevel.beginner, CourseLevel.intermediate, CourseLevel.advanced][
          Math.floor(Math.random() * 3)
        ],
        language: [Language.en, Language.hi, Language.bn, Language.ta, Language.te, Language.kn][
          Math.floor(Math.random() * 6)
        ],
        isPublished: true,
        publishedAt: new Date(),
        createdBy: { connect: { id: admin.id } },
        primaryTopic: { connect: { id: topics[c % topics.length].id } },
        creators: {
          connect: [
            { id: creators[c % creators.length].id },
            { id: creators[(c + 1) % creators.length].id },
          ],
        },
        tags: {
          connect: [{ id: tags[c % tags.length].id }, { id: tags[(c + 2) % tags.length].id }],
        },
      },
    });

    // Modules
    const moduleCount = faker.number.int({ min: 2, max: 3 });
    for (let m = 0; m < moduleCount; m++) {
      const courseModule = await prisma.module.create({
        data: {
          courseId: course.id,
          index: m,
          title: `Module ${m + 1}`,
          description: faker.lorem.sentences({ min: 1, max: 2 }),
        },
      });

      // Lessons
      const lessonCount = faker.number.int({ min: 5, max: 8 });
      for (let l = 0; l < lessonCount; l++) {
        await prisma.lesson.create({
          data: {
            courseId: course.id,
            moduleId: courseModule.id,
            index: l,
            title: `Lesson ${l + 1}`,
            synopsis: faker.lorem.sentences({ min: 1, max: 2 }),
            durationSec: faker.number.int({ min: 120, max: 900 }),
            videoProvider: VideoProvider.external,
            externalUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
            posterImage: `https://picsum.photos/seed/course${c}-m${m}-l${l}/800/450`,
            isFreePreview: l === 0,
            isPublished: true,
          },
        });
      }
    }
  }

  // Collections
  const collection = await prisma.collection.create({
    data: {
      slug: "starter-path",
      title: "Starter Path: Finance Basics",
      description: "A curated path to master the basics of personal finance and taxes.",
      heroImage: `https://picsum.photos/seed/collection1/1200/400`,
    },
  });
  const topCourses = await prisma.course.findMany({ take: 6, orderBy: { createdAt: "desc" } });
  await Promise.all(
    topCourses.map((c, i) =>
      prisma.collectionItem.create({
        data: { collectionId: collection.id, courseId: c.id, index: i },
      }),
    ),
  );

  // FAQs
  await prisma.fAQ.createMany({
    data: [
      { question: "How do I enroll?", answer: "Sign in and click Enroll on the course page." },
      { question: "Do you offer certificates?", answer: "Not yet, but coming soon." },
    ],
  });

  // Testimonials
  await prisma.testimonial.createMany({
    data: [
      { author: "Ravi", role: "Student", message: "Super practical lessons!" },
      { author: "Anita", role: "Founder", message: "Helped me understand MSME schemes." },
    ],
  });

  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
