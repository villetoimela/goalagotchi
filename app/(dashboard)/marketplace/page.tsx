import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function MarketplacePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Marketplace</h1>
        <p className="mt-2 text-gray-600">
          Customize your pet with items you unlock
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your Leafs</CardTitle>
          <CardDescription>In-game currency earned from saving</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-green-600">🍃 0</p>
        </CardContent>
      </Card>

      <div>
        <h2 className="mb-4 text-2xl font-bold">Available Items</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Backgrounds</CardTitle>
              <CardDescription>Change your pet's environment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-blue-100 to-blue-200">
                <span className="text-4xl">🏝️</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Coming soon</span>
                <Button size="sm" disabled>
                  Locked
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Props</CardTitle>
              <CardDescription>Add interactive items</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-green-100 to-green-200">
                <span className="text-4xl">🌱</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Coming soon</span>
                <Button size="sm" disabled>
                  Locked
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Boosts</CardTitle>
              <CardDescription>Temporary XP multipliers</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-purple-100 to-purple-200">
                <span className="text-4xl">⚡</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-medium">Coming soon</span>
                <Button size="sm" disabled>
                  Locked
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
