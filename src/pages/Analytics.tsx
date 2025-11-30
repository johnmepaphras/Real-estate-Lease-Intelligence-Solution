import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  Download,
  Calendar,
  DollarSign,
  Building2,
  FileText,
  Clock,
  Activity
} from "lucide-react";
import { Progress } from "@/components/ui/progress";

export default function Analytics() {
  const metrics = [
    {
      title: "Total Portfolio Value",
      value: "$42.8M",
      change: "+8.2%",
      icon: DollarSign,
      trend: "up",
    },
    {
      title: "Active Leases",
      value: "1,198",
      change: "+12 this month",
      icon: FileText,
      trend: "up",
    },
    {
      title: "Properties",
      value: "87",
      change: "Across 12 states",
      icon: Building2,
      trend: "neutral",
    },
    {
      title: "Avg Processing Time",
      value: "4.2 min",
      change: "-23% faster",
      icon: Clock,
      trend: "up",
    },
  ];

  const upcomingRenewals = [
    { property: "Downtown Plaza", tenant: "Fashion Retail Corp", date: "Apr 15, 2024", value: "$12,500/mo" },
    { property: "Business Center", tenant: "Tech Solutions Inc", date: "May 1, 2024", value: "$22,950/mo" },
    { property: "Medical Plaza", tenant: "Healthcare Services", date: "Jun 20, 2024", value: "$28,800/mo" },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Portfolio insights and performance metrics
          </p>
        </div>
        <Button className="gap-2 w-full sm:w-auto">
          <Download className="h-4 w-4" />
          <span className="hidden sm:inline">Export Report</span>
          <span className="sm:hidden">Export</span>
        </Button>
      </div>

      {/* Metrics Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <Card 
            key={metric.title}
            className="animate-fade-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <div className="p-2 rounded-lg bg-accent/10">
                <metric.icon className="h-4 w-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center gap-1 mt-1">
                {metric.trend === "up" && <TrendingUp className="h-3 w-3 text-success" />}
                <p className="text-xs text-muted-foreground">{metric.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {/* Lease Expiration Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>Lease Expiration Timeline</CardTitle>
            <CardDescription>Next 12 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { month: "Q1 2024", count: 23, total: 1198 },
                { month: "Q2 2024", count: 41, total: 1198 },
                { month: "Q3 2024", count: 18, total: 1198 },
                { month: "Q4 2024", count: 32, total: 1198 },
              ].map((quarter) => (
                <div key={quarter.month} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium">{quarter.month}</span>
                    <span className="text-muted-foreground">
                      {quarter.count} leases ({((quarter.count / quarter.total) * 100).toFixed(1)}%)
                    </span>
                  </div>
                  <Progress value={(quarter.count / quarter.total) * 100} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Renewals */}
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Renewals</CardTitle>
            <CardDescription>Requires attention in next 90 days</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingRenewals.map((renewal, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-lg border p-3 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning/10">
                    <Calendar className="h-5 w-5 text-warning" />
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">{renewal.property}</p>
                      <span className="text-sm font-semibold text-accent">{renewal.value}</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{renewal.tenant}</p>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span>{renewal.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Performance */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-accent" />
            <CardTitle>AI Extraction Performance</CardTitle>
          </div>
          <CardDescription>Last 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Average Confidence</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">94.8%</span>
                <span className="text-sm text-success">+2.3%</span>
              </div>
              <Progress value={94.8} className="h-2" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Auto-Approved</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">87%</span>
                <span className="text-sm text-success">+5%</span>
              </div>
              <Progress value={87} className="h-2" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-muted-foreground">Processing Speed</p>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">4.2m</span>
                <span className="text-sm text-success">-23%</span>
              </div>
              <Progress value={77} className="h-2" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
