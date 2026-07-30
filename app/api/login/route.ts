import { prisma } from "@/lib/prisma";
import bcrypt from "bcrypt";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  const user = await prisma.user.findUnique({
    where: {
      email,
    },
  });
  console.log("EMAIL ENTERED:", email);
  console.log("USER:", user);
  if (!user) {
    return NextResponse.json(
      {
        error: "Invalid credentials",
      },
      {
        status: 401,
      },
    );
  }

  console.log("PASSWORD FROM FORM:", password);

  console.log("PASSWORD FROM DB:", user.password);

  const validPassword = await bcrypt.compare(password, user.password);

  console.log("PASSWORD MATCH:", validPassword);
  if (!validPassword) {
    return NextResponse.json(
      {
        error: "Invalid credentials",
      },
      {
        status: 401,
      },
    );
  }

  return NextResponse.json({
    message: "Login successful",

    user: {
      id: user.id,
      name: user.name,
      role: user.role,
    },
  });
}
