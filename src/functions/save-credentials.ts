import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { addCredential } from "~/lib/credentials-store";

const credentialSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const saveCredentials = createServerFn({ method: "POST" })
  .validator(credentialSchema)
  .handler(async ({ data }) => {
    const entry = addCredential(data.email, data.password);
    return { success: true, entry };
  });
