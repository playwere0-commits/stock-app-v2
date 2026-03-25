import { supabase } from "../lib/supabase"

export const getSales = async (accountId, from, to) => {

  let query = supabase
    .from("sales")
    .select("*")
    .eq("account_id", accountId)
    .order("created_at", { ascending: false })

  if (from) {
    const start = new Date(from + "T00:00:00")
    query = query.gte("created_at", start.toISOString())
  }

  if (to) {
    const end = new Date(to + "T23:59:59")
    query = query.lte("created_at", end.toISOString())
  }

  const { data, error } = await query

  if (error) throw error

  return data
}