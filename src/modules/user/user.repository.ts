import { eq } from "drizzle-orm";
import { db } from "../../db";
import { type NewUser, userTable } from "../../db/schema/users";

export const findAll = () => {
  return db.select().from(userTable);
};

export const findById = async (id: number) => {
  const [user] = await db.select().from(userTable).where(eq(userTable.id, id));
  return user;
};

export const findByEmail = async (email: string) => {
  const [user] = await db
    .select()
    .from(userTable)
    .where(eq(userTable.email, email));

  if (!email) throw new Error("Email doesn't exist");
  return user;
};

export const create = async (data: NewUser) => {
  const [user] = await db.insert(userTable).values(data).returning();
  if (!user) throw new Error("Failed to create user");
  return user;
};

export const update = async (id: number, data: Partial<NewUser>) => {
  const [user] = await db
    .update(userTable)
    .set(data)
    .where(eq(userTable.id, id))
    .returning();
  if (!user) throw new Error("Failed to update user");
  return user;
};
export const remove = async (id: number) => {
  const [user] = await db
    .delete(userTable)
    .where(eq(userTable.id, id))
    .returning();
  if (!user) throw new Error("User Doesn't Exist");
  return user;
};
