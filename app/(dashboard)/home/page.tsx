import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { AddSavingsForm } from "@/components/features/add-savings-form";

export default async function HomePage() {
  const supabase = await createClient();

  // Get current user
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  // Fetch user profile
  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("user_id", user.id)
    .single();

  // Fetch pet state
  const { data: petState } = await supabase
    .from("pet_state")
    .select("*")
    .eq("user_id", user.id)
    .single();

  // Fetch current month's target
  const currentMonth = new Date().toISOString().slice(0, 7);
  const { data: monthlyTarget } = await supabase
    .from("monthly_targets")
    .select("*")
    .eq("user_id", user.id)
    .eq("month", currentMonth)
    .single();

  // Fetch recent savings entries
  const { data: recentEntries } = await supabase
    .from("savings_entries")
    .select("*")
    .eq("user_id", user.id)
    .order("date", { ascending: false })
    .limit(5);

  // Calculate monthly progress
  const savedThisMonth = profile?.current_savings_balance || 0;
  const monthlyGoal = monthlyTarget?.goal_amount || profile?.monthly_savings_target || 1;
  const monthlyProgress = Math.min(Math.round((savedThisMonth / monthlyGoal) * 100), 100);

  // Pet visual emoji based on stage
  const petEmojis: Record<string, string> = {
    egg: "🥚",
    hatchling: "🐣",
    young: "🐥",
    adult: "🐦",
    evolved: "🦅",
  };
  const petEmoji = petEmojis[petState?.visual_stage || "egg"] || "🥚";

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-2 text-gray-600">
            Welcome back! Here's your savings progress.
          </p>
        </div>
        <AddSavingsForm />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Current Savings</CardTitle>
            <CardDescription>Your total savings balance</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">
              €{savedThisMonth.toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Goal</CardTitle>
            <CardDescription>Progress this month</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{monthlyProgress}%</p>
            <p className="mt-2 text-sm text-gray-500">
              €{savedThisMonth.toFixed(2)} / €{monthlyGoal.toFixed(2)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pet Level</CardTitle>
            <CardDescription>Your pet's current level</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">Level {petState?.current_level || 1}</p>
            <p className="mt-2 text-sm text-gray-500">
              {petState?.current_xp || 0} / {(petState?.current_level || 1) * 100} XP
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Pet: {profile?.pet_name || "Unnamed"}</CardTitle>
          <CardDescription>Take care of your virtual companion by saving money</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 p-12">
            <div className="text-center">
              <div className="text-6xl">{petEmoji}</div>
              <p className="mt-4 text-sm text-gray-600">
                {petState?.visual_stage === "egg"
                  ? `${profile?.pet_name || "Your pet"} is waiting to hatch!`
                  : `${profile?.pet_name || "Your pet"} is growing strong!`}
              </p>
              {petState && petState.streak_count > 0 && (
                <p className="mt-2 text-sm font-medium text-purple-600">
                  🔥 {petState.streak_count} day streak!
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Your latest savings entries</CardDescription>
        </CardHeader>
        <CardContent>
          {recentEntries && recentEntries.length > 0 ? (
            <div className="space-y-3">
              {recentEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between border-b border-gray-100 pb-3 last:border-0"
                >
                  <div>
                    <p className="font-medium">€{Number(entry.amount).toFixed(2)}</p>
                    {entry.note && (
                      <p className="text-sm text-gray-500">{entry.note}</p>
                    )}
                  </div>
                  <p className="text-sm text-gray-500">
                    {new Date(entry.date).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-gray-500">
              No savings entries yet. Start saving to see your progress!
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
