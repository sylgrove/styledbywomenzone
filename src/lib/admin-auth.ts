import "server-only";

import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";

export async function getAdminContext() {
  const authClient = await createClient();
  const {
    data: { user },
    error,
  } = await authClient.auth.getUser();

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (
    error ||
    !user ||
    !adminEmail ||
    user.email?.trim().toLowerCase() !== adminEmail
  ) {
    return null;
  }

  const supabase = createAdminClient();
  if (!supabase) {
    throw new Error("Admin database configuration is missing.");
  }

  return { user, supabase };
}
