import "server-only";

import { createClient } from "@/utils/supabase/server";

export async function getAdminContext() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (
    error ||
    !user ||
    !adminEmail ||
    user.email?.trim().toLowerCase() !== adminEmail
  ) {
    return null;
  }

  // Keep CMS CRUD and uploads on the signed-in admin session so database
  // and Storage RLS policies remain the source of authorization.
  return { user, supabase };
}
