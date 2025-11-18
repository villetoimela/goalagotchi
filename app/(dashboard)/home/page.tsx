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
    <div className="space-y-6 pb-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-gray-600">
            Welcome back! Here's your savings progress.
          </p>
        </div>
        <AddSavingsForm />
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {/* Current Savings */}
        <div className="bg-blue-500 rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-blue-100">Current Savings</div>
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">💰</div>
          </div>
          <p className="text-4xl font-bold text-white mb-1">
            €{savedThisMonth.toFixed(2)}
          </p>
          <p className="text-sm text-blue-100">Your total balance</p>
        </div>

        {/* Monthly Goal */}
        <div className="bg-green-500 rounded-2xl p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-green-100">Monthly Goal</div>
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">🎯</div>
          </div>
          <p className="text-4xl font-bold text-white mb-1">{monthlyProgress}%</p>
          <p className="text-sm text-green-100 mb-3">
            €{savedThisMonth.toFixed(2)} / €{monthlyGoal.toFixed(2)}
          </p>
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div
              className="bg-white h-full rounded-full transition-all duration-500"
              style={{ width: `${monthlyProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Pet Level */}
        <div className="bg-purple-500 rounded-2xl p-6 shadow-soft sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between mb-4">
            <div className="text-sm font-semibold text-purple-100">Pet Level</div>
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl">⭐</div>
          </div>
          <p className="text-4xl font-bold text-white mb-1">Level {petState?.current_level || 1}</p>
          <p className="text-sm text-purple-100 mb-3">
            {petState?.current_xp || 0} / {(petState?.current_level || 1) * 100} XP
          </p>
          <div className="bg-white/20 rounded-full h-2 overflow-hidden">
            <div
              className="bg-white h-full rounded-full transition-all duration-500"
              style={{ width: `${((petState?.current_xp || 0) / ((petState?.current_level || 1) * 100)) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Pet Card */}
      <div className="bg-pink-500 rounded-2xl shadow-soft overflow-hidden">
        <div className="px-6 py-4 bg-pink-600">
          <h2 className="text-lg font-bold text-white">Your Pet: {profile?.pet_name || "Unnamed"}</h2>
          <p className="text-sm text-pink-100">Take care of your virtual companion</p>
        </div>
        <div className="p-6">
          <div className="flex flex-col items-center justify-center rounded-2xl bg-white/20 p-12">
            <div className="text-8xl mb-4">{petEmoji}</div>
            <p className="text-lg font-semibold text-white mb-2">
              {petState?.visual_stage === "egg"
                ? `${profile?.pet_name || "Your pet"} is waiting to hatch!`
                : `${profile?.pet_name || "Your pet"} is growing strong!`}
            </p>
            {petState && petState.streak_count > 0 && (
              <div className="inline-block bg-orange-500 text-white px-4 py-2 rounded-full font-semibold text-sm">
                🔥 {petState.streak_count} day streak!
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity Card */}
      <div className="bg-yellow-400 rounded-2xl shadow-soft overflow-hidden">
        <div className="px-6 py-4 bg-yellow-500">
          <h2 className="text-lg font-bold text-yellow-900">Recent Activity</h2>
          <p className="text-sm text-yellow-800">Your latest savings entries</p>
        </div>
        <div className="p-6">
          {recentEntries && recentEntries.length > 0 ? (
            <div className="space-y-3">
              {recentEntries.map((entry) => (
                <div
                  key={entry.id}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/40 hover:bg-white/60 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-yellow-600 flex items-center justify-center text-xl">
                      💸
                    </div>
                    <div>
                      <p className="font-semibold text-yellow-900">€{Number(entry.amount).toFixed(2)}</p>
                      {entry.note && (
                        <p className="text-sm text-yellow-800">{entry.note}</p>
                      )}
                    </div>
                  </div>
                  <p className="text-sm font-medium text-yellow-800">
                    {new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📊</div>
              <p className="text-yellow-900 font-medium">No savings entries yet</p>
              <p className="text-sm text-yellow-800 mt-1">
                Click "+ Add Savings" to get started!
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
