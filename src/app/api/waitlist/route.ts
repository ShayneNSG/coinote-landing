import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_EMAIL_LENGTH = 254;

// Same voice as the form. No exclamation marks.
const MESSAGES = {
  empty: "Enter your email to join the waitlist.",
  invalid: "That email doesn’t look quite right. Check it and try again.",
  badRequest: "Something didn’t send properly. Please try again.",
  server: "Couldn’t save your email just now. Please try again in a minute.",
};

const ok = () => NextResponse.json({ success: true });
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return fail(MESSAGES.badRequest, 400);
  }

  const { email, wantsDesktop, trap } = (body ?? {}) as Record<string, unknown>;

  // Spam trap: people never see this field, bots fill it in.
  // Answer like a success so bots learn nothing, and save nothing.
  if (typeof trap === "string" && trap.trim() !== "") {
    return ok();
  }

  if (typeof email !== "string" || email.trim() === "") {
    return fail(MESSAGES.empty, 400);
  }

  const trimmedEmail = email.trim().toLowerCase();
  if (trimmedEmail.length > MAX_EMAIL_LENGTH || !EMAIL_REGEX.test(trimmedEmail)) {
    return fail(MESSAGES.invalid, 400);
  }

  const row = {
    email: trimmedEmail,
    source: "landing",
    wants_desktop: wantsDesktop === true,
  };

  try {
    let { error } = await supabase.from("waitlist").insert(row);

    // If the wants_desktop column hasn't been added to Supabase yet, still save the email.
    if (error?.code === "PGRST204" && error.message.includes("wants_desktop")) {
      console.warn("waitlist.wants_desktop column missing; saving email without it");
      ({ error } = await supabase
        .from("waitlist")
        .insert({ email: row.email, source: row.source }));
    }

    if (error) {
      // Already on the list (unique email): treat as success, and don't reveal who signed up.
      if (error.code === "23505") return ok();

      console.error("Supabase error:", error);
      return fail(MESSAGES.server, 500);
    }

    return ok();
  } catch (error) {
    console.error("Waitlist error:", error);
    return fail(MESSAGES.server, 500);
  }
}
