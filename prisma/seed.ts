import { Role } from '@/generated/prisma/enums'
import { PrismaClient } from '../generated/prisma/client'

//prisma client to
const adapter = new PrismaNeon({ connectionString: process.env.DATABASE_URL })
const prisma = new PrismaClient({ adapter })

import bcryptinstance from '@/utils/bcryptpass'
import { PrismaNeon } from '@prisma/adapter-neon'
async function main() {
  console.log('🌱 Seeding...')

  // before seed delete previous data
  await prisma.lecture.deleteMany()
  await prisma.course.deleteMany()
  await prisma.user.deleteMany()

  //reset sequence to 1

  await prisma.$executeRawUnsafe(`ALTER SEQUENCE "User_id_seq" RESTART WITH 1;`)
  await prisma.$executeRawUnsafe(`ALTER SEQUENCE "Course_id_seq" RESTART WITH 1;`)
  await prisma.$executeRawUnsafe(`ALTER SEQUENCE "Lecture_id_seq" RESTART WITH 1;`)

  const adminPassword = await bcryptinstance.hashPassword(process.env.ADMIN_PASSWORD || 'admin@123')
  //create admin
  const admin = await prisma.user.create({
    data: {
      name: 'Admin',
      email: 'admin@example.com',
      hashedPassword: adminPassword,
      role: Role.ADMIN,
    },
  })
  const Instructor1 = await prisma.user.create({
    data: {
      name: 'Rahul',
      email: 'rahul@gmail.com',
      hashedPassword: await bcryptinstance.hashPassword(`rahul@123`),
    },
  })
  const Instructor2 = await prisma.user.create({
    data: {
      name: 'rohan',
      email: 'rohan@gmail.com',
      hashedPassword: await bcryptinstance.hashPassword(`rohan@123`),
    },
  })

  //create course
  const Course1 = await prisma.course.create({
    data: {
      title: 'Full Stack Web Development',
      description: 'Learn React, Next.js, Node.js aur PostgreSQL se scratch tak.',
      level: 1,
      image: 'https://ik.imagekit.io/ff8pztjev/thumbnail',
    },
  })

  const Course2 = await prisma.course.create({
    data: {
      title: 'Full Stack Web Development',
      description: 'Learn React, Next.js, Node.js aur PostgreSQL se scratch tak.',
      level: 1,
      image: 'https://ik.imagekit.io/ff8pztjev/thumbnail',
    },
  })

  await prisma.lecture.createMany({
    data: [
      {
        instructorId: Instructor1.id,
        courseId: Course1.id,
        date: new Date(),
      },
      {
        instructorId: Instructor2.id,
        courseId: Course2.id,
        date: new Date(),
      },
      {
        instructorId: Instructor1.id,
        courseId: Course2.id,
        date: new Date(),
      },
    ],
  })

  console.log('✅ Seeding complete!')
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
