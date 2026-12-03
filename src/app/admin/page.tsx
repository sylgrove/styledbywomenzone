import { redirect } from "next/navigation";
import { createAdminClient } from "@/utils/supabase/admin";
import { createClient } from "@/utils/supabase/server";
import type { BlogPost } from "@/lib/blog";
import AdminOrders from "./AdminOrders";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const authClient = await createClient();

  const {
    data: { user },
  } = await authClient.auth.getUser();

  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (
    !user ||
    !adminEmail ||
    user.email?.trim().toLowerCase() !== adminEmail
  ) {
    redirect("/admin/login");
  }

  let orders: Record<string, unknown>[] = [];
  let products: Record<string, unknown>[] = [];

  // Production keeps the existing privileged order/customer read path.
  // The preview build can still exercise the Blog CMS without copying the
  // service-role secret into preview. Product rows are readable to the admin
  // through the existing admin RLS policy; private order tables stay hidden.
  const adminSupabase = createAdminClient();

  if (adminSupabase) {
    const { data: orderRows, error: ordersError } = await adminSupabase
      .from("orders")
      .select(`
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
      `)
      .order("created_at", { ascending: false });

    if (ordersError) {
      console.error("Admin orders error:", ordersError.message);
      throw new Error("Unable to load orders.");
    }
    orders = (orderRows ?? []) as Record<string, unknown>[];

    const { data: productRows, error: productsError } = await adminSupabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (productsError) {
      console.error("Admin products error:", productsError.message);
      throw new Error("Unable to load products.");
    }
    products = (productRows ?? []) as Record<string, unknown>[];
  } else {
    console.warn("Admin preview: order management is disabled without the server service-role secret.");
    const { data: productRows, error: productsError } = await authClient
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (productsError) {
      console.error("Admin preview products error:", productsError.message);
      throw new Error("Unable to load products.");
    }
    products = (productRows ?? []) as Record<string, unknown>[];
  }

  const { data: blogRows, error: blogError } = await authClient
    .from("blog_posts")
    .select("*")
    .order("updated_at", { ascending: false });

  if (blogError) {
    console.error("Admin blog posts error:", blogError.message);
    throw new Error("Unable to load blog posts.");
  }

  return (
    <AdminOrders
      orders={orders as never[]}
      products={products as never[]}
      blogPosts={(blogRows ?? []) as BlogPost[]}
    />
  );
}
