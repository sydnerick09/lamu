
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function POST(req){
  const body = await req.json();
  const hashed = await bcrypt.hash(body.password,10);

  await prisma.user.create({
    data:{
      username:body.username,
      phone:body.phone,
      password:hashed
    }
  });

  return Response.json({ok:true});
}
