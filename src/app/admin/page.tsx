import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { createAdminClient } from "@/utils/supabase/admin";
import type { BlogPost } from "@/lib/blog";
import AdminOrders from "./AdminOrders";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const authClient = await createClient();

  const {
    data: { user },
  } = await authClient.auth.getUser();

  const adminEmail = process.env.ADMIN_EMAIL;

  if (
    !user ||
    !adminEmail ||
    user.email?.toLowerCase() !== adminEmail.toLowerCase()
  ) {
    redirect("/admin/login");
  }

  const supabase = createAdminClient();
  if (!supabase) {
    throw new Error("Supabase server configuration is missing.");
  }

  const { data: orders, error: ordersError } = await supabase
    .from("orders")
    .select(
      `
      *,
      customers (full_name, phone, email),
      order_items (
        product_name,
        brand,
        selected_option,
        quantity,
        unit_price,
        line_total
      )
    `,
    )
    .order("created_at", { ascending: false });

  if (ordersError) {
    console.error("Admin orders error:", ordersError.message);
    throw new Error("Unable to load orders.");
  }

  const { data: products, error: productsError } = await supabase
    .from("products")
    .select("*")
    .order("created_at", { ascending: false });

  if (productsError) {
    console.error("Admin products error:", productsError.message);
    throw new Error("Unable to load products.");
  }

  const { data: blogPosts, error: blogError } = await supabase
    .from("blog_posts")
    .select("*")
    .order("updated_at", { ascending: false });

  if (blogError) {
    console.error("Admin blog posts error:", blogError.message);
  }

  return (
    <AdminOrders
      orders={orders ?? []}
      products={products ?? []}
      blogPosts={(blogPosts ?? []) as BlogPost[]}
    />
  );
}
