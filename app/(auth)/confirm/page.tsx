import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function ConfirmPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl">Check your email</CardTitle>
          <CardDescription>
            We sent you a confirmation link
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-900">
            <p className="font-medium">Almost there!</p>
            <p className="mt-2">
              Please check your email and click the confirmation link to complete your registration.
            </p>
          </div>
          <div className="text-center">
            <a href="/login" className="text-sm text-blue-600 hover:underline">
              Back to login
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
