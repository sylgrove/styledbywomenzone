import { cache } from "react";
import { createClient } from "@/utils/supabase/server";
import { mapProductRow, type Product, type ProductBrand, type ProductRow } from "@/data/products";

export const getPublishedProductsByBrand = cache(async (brand: ProductBrand): Promise<Product[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("brand", brand)
    .eq("is_published", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Published brand products could not be loaded:", error.message);
    return [];
  }

  return (data ?? []).map((row) => mapProductRow(row as ProductRow));
});

export const getPublishedProductById = cache(async (id: string): Promise<Product | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", id)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error("Published product could not be loaded:", error.message);
    return null;
  }

  return data ? mapProductRow(data as ProductRow) : null;
});

export const getRelatedPublishedProducts = cache(async (
  brand: ProductBrand,
  currentProductId: string,
): Promise<Product[]> => {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("brand", brand)
    .eq("is_published", true)
    .neq("id", currentProductId)
    .order("created_at", { ascending: false })
    .limit(4);

  if (error) {
    console.error("Related published products could not be loaded:", error.message);
    return [];
  }

  return (data ?? []).map((row) => mapProductRow(row as ProductRow));
});
