"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import {
  calculateXP,
  calculateLevelProgress,
  getPetVisualStage,
} from "@/lib/utils/xp-calculator";

export async function addSavingsEntry(formData: FormData) {
  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in to add savings" };
  }

  // Extract and validate form data
  const amount = parseFloat(formData.get("amount") as string);
  const date = formData.get("date") as string;
  const note = (formData.get("note") as string) || null;

  if (!amount || amount <= 0) {
    return { error: "Please enter a valid amount" };
  }

  if (!date) {
    return { error: "Please select a date" };
  }

  // 1. Insert savings entry
  const { error: savingsError } = await supabase.from("savings_entries").insert({
    user_id: user.id,
    amount,
    date,
    note,
    status: "confirmed",
  });

  if (savingsError) {
    console.error("Savings entry error:", savingsError);
    return { error: "Failed to add savings entry. Please try again." };
  }

  // 2. Update profile balance
  const { data: profile, error: profileFetchError } = await supabase
    .from("profiles")
    .select("current_savings_balance")
    .eq("user_id", user.id)
    .single();

  if (profileFetchError) {
    console.error("Profile fetch error:", profileFetchError);
    return { error: "Failed to update balance" };
  }

  const newBalance = (profile?.current_savings_balance || 0) + amount;

  const { error: balanceUpdateError } = await supabase
    .from("profiles")
    .update({ current_savings_balance: newBalance })
    .eq("user_id", user.id);

  if (balanceUpdateError) {
    console.error("Balance update error:", balanceUpdateError);
  }

  // 3. Calculate and award XP
  const xpEarned = calculateXP(amount);

  const { data: petState, error: petFetchError } = await supabase
    .from("pet_state")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (petFetchError || !petState) {
    console.error("Pet state fetch error:", petFetchError);
    return { error: "Failed to update pet XP" };
  }

  const levelProgress = calculateLevelProgress(
    petState.current_level,
    petState.current_xp,
    petState.total_xp,
    xpEarned
  );

  const newVisualStage = getPetVisualStage(levelProgress.newLevel);

  const { error: petUpdateError } = await supabase
    .from("pet_state")
    .update({
      current_level: levelProgress.newLevel,
      current_xp: levelProgress.newCurrentXP,
      total_xp: levelProgress.newTotalXP,
      visual_stage: newVisualStage,
    })
    .eq("user_id", user.id);

  if (petUpdateError) {
    console.error("Pet state update error:", petUpdateError);
  }

  // 4. Update monthly target progress
  const currentMonth = new Date(date).toISOString().slice(0, 7);
  const { data: monthlyTarget } = await supabase
    .from("monthly_targets")
    .select("*")
    .eq("user_id", user.id)
    .eq("month", currentMonth)
    .single();

  if (monthlyTarget) {
    // Update completion status if goal is reached
    const completionStatus =
      newBalance >= monthlyTarget.goal_amount ? "completed" : "in_progress";

    await supabase
      .from("monthly_targets")
      .update({ completion_status: completionStatus })
      .eq("user_id", user.id)
      .eq("month", currentMonth);
  }

  // Revalidate the home page to show updated data
  revalidatePath("/home");

  // Return success message with XP info
  let message = `Saved €${amount.toFixed(2)} and earned ${xpEarned} XP!`;
  if (levelProgress.leveledUp) {
    message += ` 🎉 Level up! You're now level ${levelProgress.newLevel}!`;
  }

  return {
    success: true,
    message,
    xpEarned,
    leveledUp: levelProgress.leveledUp,
    newLevel: levelProgress.newLevel,
  };
}
