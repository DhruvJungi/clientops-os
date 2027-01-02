import { userSchema } from "@clientops/shared";

const result = userSchema.safeParse({
  id: "1",
  name: "Dhruv",
  email: "dhruv@example.com",
});

if (!result.success) {
  throw new Error("Web schema validation failed");
}

console.log("Web shared schema working");
