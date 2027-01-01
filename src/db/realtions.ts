import { defineRelations } from "drizzle-orm";
import { profilestable } from "./schema/profile";
import { tagsTable } from "./schema/tags";
import { todosTable } from "./schema/todos";
import { todoTagsTable } from "./schema/todotags";
import { usersTable } from "./schema/users";
export const relations = defineRelations(
  {
    users: usersTable,
    profiles: profilestable,
    todos: todosTable,
    tags: tagsTable,
    todoTags: todoTagsTable,
  },
  (r) => ({
    users: {
      profile: r.one.profiles({
        from: r.users.id,
        to: r.profiles.userId,
      }),
    },
    profiles: {
      users: r.one.users({
        from: r.profiles.userId,
        to: r.users.id,
        optional: false,
      }),
    },
  }),
);
