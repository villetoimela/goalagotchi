"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function checkExistingProfile(): Promise<boolean> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return false;

  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("user_id", user.id)
    .single();

  return !!profile;
}

export async function completeOnboarding(formData: FormData) {
  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return { error: "You must be logged in to complete onboarding" };
  }

  // Extract form data
  const petName = formData.get("petName") as string;
  const monthlyTarget = parseFloat(formData.get("monthlyTarget") as string);
  const savingStyle = formData.get("savingStyle") as string;
  const goal6m = formData.get("goal6m") as string;
  const goal12m = formData.get("goal12m") as string;
  const goal24m = formData.get("goal24m") as string;

  // Validate required fields
  if (!petName || !monthlyTarget || monthlyTarget <= 0) {
    return { error: "Please fill in all required fields" };
  }

  // 1. Create profile
  const { error: profileError } = await supabase.from("profiles").insert({
    user_id: user.id,
    pet_name: petName,
    monthly_savings_target: monthlyTarget,
    saving_style: savingStyle,
    current_savings_balance: 0,
    long_term_goal_6m: goal6m ? parseFloat(goal6m) : null,
    long_term_goal_12m: goal12m ? parseFloat(goal12m) : null,
    long_term_goal_24m: goal24m ? parseFloat(goal24m) : null,
  });

  if (profileError) {
    console.error("Profile creation error:", profileError);
    return { error: "Failed to create profile. Please try again." };
  }

  // 2. Create initial pet state
  const { error: petStateError } = await supabase.from("pet_state").insert({
    user_id: user.id,
    current_level: 1,
    current_xp: 0,
    total_xp: 0,
    visual_stage: "egg",
    streak_count: 0,
  });

  if (petStateError) {
    console.error("Pet state creation error:", petStateError);
    return { error: "Failed to initialize pet. Please try again." };
  }

  // 3. Create initial monthly target for current month
  const currentMonth = new Date().toISOString().slice(0, 7); // Format: YYYY-MM
  const { error: monthlyTargetError } = await supabase.from("monthly_targets").insert({
    user_id: user.id,
    month: currentMonth,
    goal_amount: monthlyTarget,
    completion_status: "not_started",
  });

  if (monthlyTargetError) {
    console.error("Monthly target creation error:", monthlyTargetError);
    // Don't fail the whole onboarding if this fails
  }

  // Success! Redirect to home
  revalidatePath("/", "layout");
  redirect("/home");
}
