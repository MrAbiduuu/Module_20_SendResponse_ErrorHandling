import { createUserSchema } from "../modules/user/user.validation";

const res = createUserSchema.safeParse({
  name: "    ",
  age: -11,
  email: "abc",
});

console.log(res.error?.issues);
