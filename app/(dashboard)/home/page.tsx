import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Welcome back! Here's your savings progress.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Current Savings</CardTitle>
            <CardDescription>Your total savings balance</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">€0.00</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Monthly Goal</CardTitle>
            <CardDescription>Progress this month</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">0%</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Pet Level</CardTitle>
            <CardDescription>Your pet's current level</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">Level 1</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Pet</CardTitle>
          <CardDescription>Take care of your virtual companion by saving money</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-purple-100 p-12">
            <div className="text-center">
              <div className="text-6xl">🥚</div>
              <p className="mt-4 text-sm text-gray-600">Your pet is waiting to hatch!</p>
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
          <p className="text-sm text-gray-500">No savings entries yet. Start saving to see your progress!</p>
        </CardContent>
      </Card>
    </div>
  );
}
