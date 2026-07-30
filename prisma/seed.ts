import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash("password123", 10);
  await prisma.user.create({
    data: {
      name: "Noel",
      email: "noel@aeromet.com",
      password: hashedPassword,
      role: "meteorologist",
    },
  });
}

main()
  .then(() => console.log("Seed completed"))
  .catch(console.error)
  .finally(() => {
    prisma.$disconnect();
  });
