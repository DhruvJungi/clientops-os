import { userSchema } from "@clientops/shared";

const result = userSchema.safeParse({
  id: "1",
  name: "Dhruv",
  email: "dhruv@example.com",
});

if (!result.success) {
  throw new Error("API schema validation failed");
}

console.log("API shared schema working");
