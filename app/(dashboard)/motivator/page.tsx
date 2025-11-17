import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function MotivatorPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Motivator</h1>
        <p className="mt-2 text-gray-600">
          See how your savings could grow over time
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Savings Projection</CardTitle>
          <CardDescription>Based on your monthly savings target</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-sm text-gray-600">6 Months</p>
              <p className="mt-2 text-2xl font-bold">€0.00</p>
            </div>
            <div className="rounded-lg bg-purple-50 p-4">
              <p className="text-sm text-gray-600">12 Months</p>
              <p className="mt-2 text-2xl font-bold">€0.00</p>
            </div>
            <div className="rounded-lg bg-green-50 p-4">
              <p className="text-sm text-gray-600">24 Months</p>
              <p className="mt-2 text-2xl font-bold">€0.00</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>What if scenarios</CardTitle>
          <CardDescription>See the impact of increasing your savings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">Current target</p>
                <p className="text-sm text-gray-600">€0/month</p>
              </div>
              <p className="text-xl font-bold">€0</p>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">+10% increase</p>
                <p className="text-sm text-gray-600">€0/month</p>
              </div>
              <p className="text-xl font-bold text-blue-600">€0</p>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">+20% increase</p>
                <p className="text-sm text-gray-600">€0/month</p>
              </div>
              <p className="text-xl font-bold text-green-600">€0</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
