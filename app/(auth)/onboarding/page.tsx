"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { completeOnboarding, checkExistingProfile } from "./actions";
import { useRouter } from "next/navigation";

type SavingStyle = "cautious" | "steady" | "aggressive";

export default function OnboardingPage() {
  const router = useRouter();

  useEffect(() => {
    // Check if user already has a profile
    checkExistingProfile().then((hasProfile) => {
      if (hasProfile) {
        router.push("/home");
      }
    });
  }, [router]);
  const [step, setStep] = useState(1);
  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState(false);

  // Form state
  const [petName, setPetName] = useState("");
  const [monthlyTarget, setMonthlyTarget] = useState("");
  const [savingStyle, setSavingStyle] = useState<SavingStyle>("steady");
  const [goal6m, setGoal6m] = useState("");
  const [goal12m, setGoal12m] = useState("");
  const [goal24m, setGoal24m] = useState("");

  const totalSteps = 3;

  async function handleSubmit() {
    setError("");
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("petName", petName);
      formData.append("monthlyTarget", monthlyTarget);
      formData.append("savingStyle", savingStyle);
      if (goal6m) formData.append("goal6m", goal6m);
      if (goal12m) formData.append("goal12m", goal12m);
      if (goal24m) formData.append("goal24m", goal24m);

      const result = await completeOnboarding(formData);
      if (result?.error) {
        setError(result.error);
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  }

  function validateStep(currentStep: number): boolean {
    if (currentStep === 1) {
      if (!petName.trim()) {
        setError("Please give your pet a name");
        return false;
      }
    }
    if (currentStep === 2) {
      const target = parseFloat(monthlyTarget);
      if (!monthlyTarget || isNaN(target) || target <= 0) {
        setError("Please enter a valid monthly savings target");
        return false;
      }
    }
    setError("");
    return true;
  }

  function nextStep() {
    if (validateStep(step)) {
      setStep(step + 1);
    }
  }

  function prevStep() {
    setStep(step - 1);
    setError("");
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4 sm:p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-soft border border-gray-100 p-6 sm:p-10">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
                Welcome! 🎉
              </h1>
              <p className="mt-2 text-gray-600">
                Let's set up your savings journey
              </p>
            </div>
            <div className="hidden sm:block text-sm font-medium text-gray-500">
              Step {step} of {totalSteps}
            </div>
          </div>

          {/* Progress bar */}
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 flex-1 rounded-full transition-all ${
                  i === step
                    ? "bg-purple-600"
                    : i < step
                    ? "bg-purple-300"
                    : "bg-gray-200"
                }`}
              />
            ))}
          </div>
        </div>

        <div>
          {error && (
            <div className="mb-6 rounded-2xl bg-red-50 border border-red-100 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {/* Step 1: Pet Name */}
          {step === 1 && (
            <div className="space-y-8">
              <div className="text-center py-8">
                <div className="text-9xl mb-6 animate-bounce">🥚</div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Meet Your New Pet!</h2>
                <p className="text-gray-600">Your savings journey starts with an egg!</p>
              </div>
              <div>
                <label htmlFor="petName" className="block text-sm font-semibold text-gray-700 mb-2">
                  What would you like to name your pet?
                </label>
                <input
                  type="text"
                  id="petName"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-lg text-gray-900 placeholder-gray-400 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
                  placeholder="e.g., Buddy, Sparky, Luna..."
                  maxLength={50}
                />
              </div>
              <Button
                onClick={nextStep}
                className="w-full h-12 text-base font-semibold rounded-xl bg-purple-600 hover:bg-purple-700 transition-colors shadow-soft text-white"
              >
                Continue →
              </Button>
            </div>
          )}

          {/* Step 2: Monthly Savings Target */}
          {step === 2 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Set Your Goals</h2>
                <p className="text-gray-600">Define your monthly savings target</p>
              </div>

              <div>
                <label htmlFor="monthlyTarget" className="block text-sm font-semibold text-gray-700 mb-2">
                  Monthly Savings Target (€)
                </label>
                <input
                  type="number"
                  id="monthlyTarget"
                  value={monthlyTarget}
                  onChange={(e) => setMonthlyTarget(e.target.value)}
                  className="block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-lg text-gray-900 placeholder-gray-400 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
                  placeholder="e.g., 200"
                  min="0"
                  step="0.01"
                />
                <p className="mt-2 text-sm text-gray-500">
                  How much do you want to save each month?
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-4">
                  Savings Style
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { value: "cautious" as SavingStyle, label: "Cautious", emoji: "🐢", desc: "Slow and steady" },
                    { value: "steady" as SavingStyle, label: "Steady", emoji: "🚶", desc: "Balanced approach" },
                    { value: "aggressive" as SavingStyle, label: "Aggressive", emoji: "🚀", desc: "Fast growth" },
                  ].map((style) => (
                    <button
                      key={style.value}
                      type="button"
                      onClick={() => setSavingStyle(style.value)}
                      className={`rounded-xl border-2 p-5 text-center transition-all ${
                        savingStyle === style.value
                          ? "border-purple-500 bg-purple-50 shadow-soft"
                          : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                      }`}
                    >
                      <div className="text-4xl mb-3">{style.emoji}</div>
                      <div className="font-semibold text-gray-900">{style.label}</div>
                      <div className="text-xs text-gray-500 mt-1">{style.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={prevStep}
                  variant="outline"
                  className="flex-1 h-12 rounded-xl font-semibold border-gray-200 hover:bg-gray-50"
                >
                  ← Back
                </Button>
                <Button
                  onClick={nextStep}
                  className="flex-1 h-12 rounded-xl font-semibold bg-purple-600 hover:bg-purple-700 transition-colors shadow-soft text-white"
                >
                  Continue →
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Long-term Goals (Optional) */}
          {step === 3 && (
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Future Plans 🎯</h2>
                <p className="text-gray-600">
                  Set your long-term savings targets (optional)
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="goal6m" className="block text-sm font-semibold text-gray-700 mb-2">
                    6-Month Goal (€)
                  </label>
                  <input
                    type="number"
                    id="goal6m"
                    value={goal6m}
                    onChange={(e) => setGoal6m(e.target.value)}
                    className="block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
                    placeholder="Optional"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div>
                  <label htmlFor="goal12m" className="block text-sm font-semibold text-gray-700 mb-2">
                    12-Month Goal (€)
                  </label>
                  <input
                    type="number"
                    id="goal12m"
                    value={goal12m}
                    onChange={(e) => setGoal12m(e.target.value)}
                    className="block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
                    placeholder="Optional"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div>
                  <label htmlFor="goal24m" className="block text-sm font-semibold text-gray-700 mb-2">
                    24-Month Goal (€)
                  </label>
                  <input
                    type="number"
                    id="goal24m"
                    value={goal24m}
                    onChange={(e) => setGoal24m(e.target.value)}
                    className="block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
                    placeholder="Optional"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={prevStep}
                  variant="outline"
                  className="flex-1 h-12 rounded-xl font-semibold border-gray-200 hover:bg-gray-50"
                >
                  ← Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="flex-1 h-12 rounded-xl font-semibold bg-purple-600 hover:bg-purple-700 transition-colors shadow-soft text-white"
                  disabled={loading}
                >
                  {loading ? "Setting up..." : "Complete Setup ✓"}
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
