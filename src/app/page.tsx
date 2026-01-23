import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-10">
        <header className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight">PricePulse</h1>
          <p className="text-muted-foreground">
            Compare grocery prices across stores and build the cheapest basket.
          </p>
        </header>

        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Search products</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input placeholder="Search: milk, eggs, bread..." />
              <Button className="sm:w-40">Search</Button>
            </div>

            <div className="mt-6 text-sm text-muted-foreground">
              Step 1 will connect MongoDB and wire this search to <code>/api/products</code>.
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
