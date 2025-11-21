import type { Metadata } from "next"
import { AppHeader } from "@/components/app-header"
import { MetricsCards } from "@/components/metrics-cards"
import { SalesChart } from "@/components/sales-chart"
import { RecentTransactions } from "@/components/recent-transactions"
import { CategoryDistribution } from "@/components/category-distribution"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata: Metadata = {
  title: "Sales Analytics Dashboard",
  description: "Data analysis and ML predictions",
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <AppHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <MetricsCards />
        </div>
        <Tabs defaultValue="overview" className="space-y-4">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="predictions">Predictions (ML)</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-4 bg-card/50">
                <CardHeader>
                  <CardTitle>Revenue over Time</CardTitle>
                  <CardDescription>Monthly revenue performance for the current fiscal year.</CardDescription>
                </CardHeader>
                <CardContent className="pl-2">
                  <SalesChart />
                </CardContent>
              </Card>
              <Card className="col-span-3 bg-card/50">
                <CardHeader>
                  <CardTitle>Recent Sales</CardTitle>
                  <CardDescription>You made 265 sales this month.</CardDescription>
                </CardHeader>
                <CardContent>
                  <RecentTransactions />
                </CardContent>
              </Card>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
              <Card className="col-span-3 bg-card/50">
                <CardHeader>
                  <CardTitle>Category Distribution</CardTitle>
                  <CardDescription>Sales breakdown by product category</CardDescription>
                </CardHeader>
                <CardContent>
                  <CategoryDistribution />
                </CardContent>
              </Card>
              <Card className="col-span-4 bg-card/50">
                <CardHeader>
                  <CardTitle>AI Insights</CardTitle>
                  <CardDescription>Automated analysis from Python backend</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4 bg-background/50">
                      <h4 className="font-semibold text-primary mb-1">Trend Alert</h4>
                      <p className="text-sm text-muted-foreground">
                        Electronics sales are trending up by 15% compared to last month. Consider restocking popular
                        items.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4 bg-background/50">
                      <h4 className="font-semibold text-chart-3 mb-1">Anomaly Detected</h4>
                      <p className="text-sm text-muted-foreground">
                        Unusual spike in returns for 'Clothing' category on Tuesdays. Investigation recommended.
                      </p>
                    </div>
                    <div className="rounded-lg border p-4 bg-background/50">
                      <h4 className="font-semibold text-chart-2 mb-1">Forecast</h4>
                      <p className="text-sm text-muted-foreground">
                        Projected revenue for next quarter is estimated to reach $124,000 based on current growth
                        trajectory.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          <TabsContent value="analytics">
            <div className="flex items-center justify-center h-96 rounded-lg border border-dashed">
              <p className="text-muted-foreground">Detailed analytics view would go here.</p>
            </div>
          </TabsContent>
          <TabsContent value="predictions">
            <div className="flex items-center justify-center h-96 rounded-lg border border-dashed">
              <p className="text-muted-foreground">Machine learning prediction interface would go here.</p>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}
