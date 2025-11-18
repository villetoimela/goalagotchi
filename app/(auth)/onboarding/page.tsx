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
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Welcome to Goalagotchi!</CardTitle>
          <CardDescription>
            Let's set up your savings journey (Step {step} of {totalSteps})
          </CardDescription>
        </CardHeader>
        <CardContent>
          {error && (
            <div className="mb-4 rounded-md bg-red-50 p-3 text-sm text-red-800">
              {error}
            </div>
          )}

          {/* Step 1: Pet Name */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-8xl">🥚</div>
                <p className="mt-4 text-gray-600">Your savings journey starts with an egg!</p>
              </div>
              <div>
                <label htmlFor="petName" className="block text-sm font-medium text-gray-700">
                  What would you like to name your pet?
                </label>
                <input
                  type="text"
                  id="petName"
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g., Buddy, Sparky, Luna..."
                  maxLength={50}
                />
              </div>
              <Button onClick={nextStep} className="w-full">
                Continue
              </Button>
            </div>
          )}

          {/* Step 2: Monthly Savings Target */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label htmlFor="monthlyTarget" className="block text-sm font-medium text-gray-700">
                  Monthly Savings Target (€)
                </label>
                <input
                  type="number"
                  id="monthlyTarget"
                  value={monthlyTarget}
                  onChange={(e) => setMonthlyTarget(e.target.value)}
                  className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="e.g., 200"
                  min="0"
                  step="0.01"
                />
                <p className="mt-2 text-sm text-gray-500">
                  How much do you want to save each month?
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Savings Style
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {[
                    { value: "cautious" as SavingStyle, label: "Cautious", emoji: "🐢", desc: "Slow and steady" },
                    { value: "steady" as SavingStyle, label: "Steady", emoji: "🚶", desc: "Balanced approach" },
                    { value: "aggressive" as SavingStyle, label: "Aggressive", emoji: "🚀", desc: "Fast growth" },
                  ].map((style) => (
                    <button
                      key={style.value}
                      type="button"
                      onClick={() => setSavingStyle(style.value)}
                      className={`rounded-lg border-2 p-4 text-center transition-all ${
                        savingStyle === style.value
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="text-3xl mb-2">{style.emoji}</div>
                      <div className="font-medium">{style.label}</div>
                      <div className="text-xs text-gray-500 mt-1">{style.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={prevStep} variant="outline" className="flex-1">
                  Back
                </Button>
                <Button onClick={nextStep} className="flex-1">
                  Continue
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Long-term Goals (Optional) */}
          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium mb-2">Long-term Goals (Optional)</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Set your savings targets for the future. You can skip this and set them later.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label htmlFor="goal6m" className="block text-sm font-medium text-gray-700">
                    6-Month Goal (€)
                  </label>
                  <input
                    type="number"
                    id="goal6m"
                    value={goal6m}
                    onChange={(e) => setGoal6m(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Optional"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div>
                  <label htmlFor="goal12m" className="block text-sm font-medium text-gray-700">
                    12-Month Goal (€)
                  </label>
                  <input
                    type="number"
                    id="goal12m"
                    value={goal12m}
                    onChange={(e) => setGoal12m(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Optional"
                    min="0"
                    step="0.01"
                  />
                </div>

                <div>
                  <label htmlFor="goal24m" className="block text-sm font-medium text-gray-700">
                    24-Month Goal (€)
                  </label>
                  <input
                    type="number"
                    id="goal24m"
                    value={goal24m}
                    onChange={(e) => setGoal24m(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                    placeholder="Optional"
                    min="0"
                    step="0.01"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button onClick={prevStep} variant="outline" className="flex-1">
                  Back
                </Button>
                <Button onClick={handleSubmit} className="flex-1" disabled={loading}>
                  {loading ? "Setting up..." : "Complete Setup"}
                </Button>
              </div>
            </div>
          )}

          {/* Progress indicator */}
          <div className="mt-6 flex justify-center gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 w-2 rounded-full ${
                  i === step ? "bg-blue-500" : i < step ? "bg-blue-300" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
