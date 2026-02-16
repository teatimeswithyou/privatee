import { hash } from "@node-rs/argon2"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

const tickets = [
  {
    title: "Ticket 1",
    content: "first ticket from db",
    status: "DONE" as const,
    deadline: "2026-3-21",
    bounty: 100,
  },
  {
    title: "Ticket 2",
    content: "second ticket from db",
    status: "OPEN" as const,
    deadline: "2026-3-21",
    bounty: 299,
  },
  {
    title: "Ticket 3",
    content: "third ticket from db",
    status: "IN_PROGRESS" as const,
    deadline: "2026-3-21",
    bounty: 1488,
  },
]

const users = [
  {
    username: "admin",
    email: "admin@admin.com",
    emailVerified: true,
  },
  {
    username: "user",
    email: "pacremar@yandex.ru",
    emailVerified: false,
  },
]

const comments = [
  { content: "First comment from DB" },
  { content: "Second comment from DB" },
  { content: "Third comment from DB" },
]

const seed = async () => {
  const t0 = performance.now()
  console.log("DB Seed: Started ...")

  await prisma.comment.deleteMany()
  await prisma.ticket.deleteMany()
  await prisma.user.deleteMany()
  await prisma.organization.deleteMany()
  await prisma.membership.deleteMany()

  const dbOrganization = await prisma.organization.create({
    data: {
      name: "Organization 1",
    },
  })

  const passwordHash = await hash("secret")

  const dbUsers = await prisma.user.createManyAndReturn({
    data: users.map((user) => ({
      ...user,
      passwordHash,
    })),
  })

  await prisma.membership.createMany({
    data: [
      {
        userId: dbUsers[0].id,
        organizationId: dbOrganization.id,
        isActive: true,
        membershipRole: "ADMIN",
      },
      {
        userId: dbUsers[1].id,
        organizationId: dbOrganization.id,
        isActive: false,
        membershipRole: "MEMBER",
      },
    ],
  })

  const dbTickets = await prisma.ticket.createManyAndReturn({
    data: tickets.map((ticket, idx) => ({
      ...ticket,
      userId: dbUsers[idx % 2].id,
      organizationId: dbOrganization.id,
    })),
  })

  await prisma.comment.createMany({
    data: comments.map((comment, i) => ({
      ...comment,
      userId: dbUsers[0].id,
      ticketId: dbTickets[0].id,
    })),
  })

  const t1 = performance.now()
  console.log(`DB Seed: Finished ${(t1 - t0).toFixed(2)}ms`)
}

seed()
