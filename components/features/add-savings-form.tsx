"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { addSavingsEntry } from "@/app/(dashboard)/home/actions";

export function AddSavingsForm() {
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    const formData = new FormData();
    formData.append("amount", amount);
    formData.append("note", note);
    formData.append("date", date);

    try {
      const result = await addSavingsEntry(formData);

      if (result?.error) {
        setError(result.error);
      } else if (result?.success) {
        setSuccess(result.message || "Savings added successfully!");
        // Reset form
        setAmount("");
        setNote("");
        setDate(new Date().toISOString().split("T")[0]);

        // Close form after 2 seconds
        setTimeout(() => {
          setIsOpen(false);
          setSuccess("");
        }, 2000);
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="w-full sm:w-auto h-11 px-6 rounded-xl bg-orange-500 hover:bg-orange-600 transition-colors shadow-soft font-semibold text-white"
      >
        <span className="text-lg mr-2">+</span> Add Savings
      </Button>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-elevated overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Add Savings</h2>
            <p className="text-sm text-gray-600">Record and earn XP!</p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center text-gray-500 font-bold"
          >
            ✕
          </button>
        </div>
        <div className="p-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="rounded-2xl bg-red-50 border border-red-100 p-4 text-sm text-red-700">
              {error}
            </div>
          )}

          {success && (
            <div className="rounded-2xl bg-green-50 border border-green-100 p-4 text-sm text-green-700 flex items-center gap-2">
              <span className="text-lg">✓</span>
              <span>{success}</span>
            </div>
          )}

          <div>
            <label htmlFor="amount" className="block text-sm font-semibold text-gray-700 mb-2">
              Amount (€) *
            </label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-lg text-gray-900 placeholder-gray-400 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
              placeholder="e.g., 50.00"
              min="0.01"
              step="0.01"
              required
            />
          </div>

          <div>
            <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">
              Date *
            </label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
              required
            />
          </div>

          <div>
            <label htmlFor="note" className="block text-sm font-semibold text-gray-700 mb-2">
              Note (optional)
            </label>
            <input
              type="text"
              id="note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="block w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-gray-900 placeholder-gray-400 transition focus:border-primary-500 focus:outline-none focus:ring-4 focus:ring-primary-100"
              placeholder="e.g., Weekly grocery savings"
              maxLength={200}
            />
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="flex-1 h-12 rounded-xl font-semibold border-gray-200 hover:bg-gray-50"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="flex-1 h-12 rounded-xl font-semibold bg-orange-500 hover:bg-orange-600 transition-colors shadow-soft text-white"
              disabled={loading}
            >
              {loading ? "Adding..." : "Add Savings"}
            </Button>
          </div>
        </form>
        </div>
      </div>
    </div>
  );
}
