import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function GrowthPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Growth Chart</h1>
        <p className="mt-2 text-gray-600">
          Track your savings progress over time
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Savings Timeline</CardTitle>
          <CardDescription>Your savings history visualized</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed border-gray-300">
            <p className="text-gray-500">Chart will be displayed here</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">€0.00</p>
            <p className="text-sm text-gray-500">Total saved</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>This Month</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">€0.00</p>
            <p className="text-sm text-gray-500">Total saved</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>This Year</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">€0.00</p>
            <p className="text-sm text-gray-500">Total saved</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
