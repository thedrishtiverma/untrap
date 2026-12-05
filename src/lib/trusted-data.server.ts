import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

let trustedClient: SupabaseClient<Database> | undefined;

/** Create a server-only service client without treating an opaque key as a JWT. */
export function getTrustedDataClient() {
  if (trustedClient) return trustedClient;

  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_SERVICE_ROLE_KEY"];
  if (!url || !key) throw new Error("Trusted data service is unavailable.");

  trustedClient = createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(init?.headers);
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
          headers.delete("Authorization");
        }
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });

  return trustedClient;
}

export async function saveSaarthiChatExchange(userId: string, userMessage: string, assistantReply: string) {
  const { error } = await getTrustedDataClient().from("chat_messages").insert([
    { user_id: userId, role: "user", content: userMessage, is_trusted: false },
    { user_id: userId, role: "assistant", content: assistantReply, is_trusted: true },
  ]);

  if (error) {
    console.error("[saarthi-chat] message save failed", error.message);
    throw new Error("Your reply could not be saved. Please try again.");
  }
}

export async function replaceCareerMatches(
  userId: string,
  rows: Record<string, unknown>[],
) {
  const db = getTrustedDataClient();
  const { error: deleteError } = await db.from("career_matches").delete().eq("user_id", userId);
  if (deleteError) {
    console.error("[career-matches] replace delete failed", deleteError.message);
    throw new Error("Career recommendations could not be saved. Please try again.");
  }
  if (!rows.length) return;

  const { error: insertError } = await db.from("career_matches").insert(rows as never[]);
  if (insertError) {
    console.error("[career-matches] replace insert failed", insertError.message);
    throw new Error("Career recommendations could not be saved. Please try again.");
  }
}

export async function updateAssessmentSessionProgress(
  userId: string,
  sessionId: string,
  progress: {
    current_question_id: string | null;
    current_layer_id: string | null;
    last_activity_at: string;
  },
) {
  return getTrustedDataClient()
    .from("ae_sessions")
    .update(progress)
    .eq("id", sessionId)
    .eq("user_id", userId)
    .select("id")
    .maybeSingle();
}

export async function completeAssessmentSession(
  userId: string,
  sessionId: string,
  completedAt: string,
) {
  return getTrustedDataClient()
    .from("ae_sessions")
    .update({ status: "completed", completed_at: completedAt, last_activity_at: completedAt })
    .eq("id", sessionId)
    .eq("user_id", userId)
    .select("id")
    .maybeSingle();
}