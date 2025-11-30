import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  FileText, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Upload,
  ArrowRight,
  Zap,
  Database,
  Activity,
  GitBranch
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Documents",
      value: "1,284",
      change: "+12.5%",
      icon: FileText,
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      title: "In Processing",
      value: "23",
      change: "Active",
      icon: Clock,
      color: "text-warning",
      bgColor: "bg-warning/10",
    },
    {
      title: "Completed",
      value: "1,198",
      change: "+8.2%",
      icon: CheckCircle2,
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      title: "Needs Review",
      value: "63",
      change: "Urgent",
      icon: AlertCircle,
      color: "text-destructive",
      bgColor: "bg-destructive/10",
    },
  ];

  const recentDocuments = [
    { name: "Retail_Lease_2024_Building_A.pdf", status: "Processing", progress: 67, date: "2 min ago" },
    { name: "Office_Lease_Amendment_Q1.pdf", status: "Review", progress: 100, date: "15 min ago" },
    { name: "Industrial_Lease_Renewal.docx", status: "Completed", progress: 100, date: "1 hour ago" },
    { name: "Multi_Tenant_Agreement_2024.pdf", status: "Processing", progress: 45, date: "3 hours ago" },
  ];

  const aiInsights = [
    { 
      title: "Rent Escalation Alert", 
      description: "12 leases have upcoming rent escalations in Q2 2024",
      type: "warning",
      action: "Review Leases"
    },
    { 
      title: "Renewal Options Expiring", 
      description: "8 renewal options require action within 90 days",
      type: "urgent",
      action: "View Details"
    },
    { 
      title: "Extraction Accuracy", 
      description: "AI confidence score improved to 94.8% this month",
      type: "success",
      action: "View Report"
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Welcome back! Here's an overview of your lease portfolio.
          </p>
        </div>
        <Button onClick={() => navigate("/upload")} className="gap-2 shadow-accent w-full sm:w-auto">
          <Upload className="h-4 w-4" />
          <span className="hidden sm:inline">Upload Documents</span>
          <span className="sm:hidden">Upload</span>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <Card 
            key={stat.title} 
            className="hover:shadow-lg transition-all duration-300 animate-fade-in-up border-border/50"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3 text-success" />
                <p className="text-xs text-muted-foreground">{stat.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Recent Documents */}
        <Card className="lg:col-span-2 border-border/50">
          <CardHeader>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <CardTitle className="text-base md:text-lg">Recent Documents</CardTitle>
                <CardDescription className="text-xs md:text-sm">Latest lease documents being processed</CardDescription>
              </div>
              <Button variant="ghost" size="sm" onClick={() => navigate("/documents")} className="w-full sm:w-auto">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentDocuments.map((doc, index) => (
                <div
                  key={index}
                  className="flex flex-col sm:flex-row sm:items-center gap-3 rounded-lg border border-border/50 p-3 md:p-4 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 space-y-2 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <p className="text-sm font-medium truncate">{doc.name}</p>
                      <Badge 
                        variant={
                          doc.status === "Completed" ? "default" : 
                          doc.status === "Review" ? "secondary" : 
                          "outline"
                        }
                        className="w-fit"
                      >
                        {doc.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-3">
                      <Progress value={doc.progress} className="h-1.5 flex-1" />
                      <span className="text-xs text-muted-foreground whitespace-nowrap">{doc.progress}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{doc.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* AI Insights */}
        <Card className="border-border/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-md bg-gradient-accent">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <CardTitle>AI Insights</CardTitle>
            </div>
            <CardDescription>Smart alerts and recommendations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <div
                  key={index}
                  className={`rounded-lg border p-4 ${
                    insight.type === "urgent" ? "border-destructive/50 bg-destructive/5" :
                    insight.type === "warning" ? "border-warning/50 bg-warning/5" :
                    "border-success/50 bg-success/5"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {insight.type === "urgent" ? (
                      <AlertCircle className="h-5 w-5 text-destructive mt-0.5" />
                    ) : insight.type === "warning" ? (
                      <Clock className="h-5 w-5 text-warning mt-0.5" />
                    ) : (
                      <Activity className="h-5 w-5 text-success mt-0.5" />
                    )}
                    <div className="flex-1 space-y-2">
                      <p className="text-sm font-medium">{insight.title}</p>
                      <p className="text-xs text-muted-foreground">{insight.description}</p>
                      <Button variant="link" size="sm" className="h-auto p-0 text-xs">
                        {insight.action}
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-border/50 bg-gradient-subtle">
        <CardHeader>
          <CardTitle className="text-base md:text-lg">Quick Actions</CardTitle>
          <CardDescription className="text-xs md:text-sm">Common tasks and workflows</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Button 
              variant="outline" 
              className="justify-start gap-3 h-auto py-4"
              onClick={() => navigate("/upload")}
            >
              <Upload className="h-5 w-5" />
              <div className="text-left">
                <p className="font-medium">Upload Batch</p>
                <p className="text-xs text-muted-foreground">Process multiple documents</p>
              </div>
            </Button>
            <Button 
              variant="outline" 
              className="justify-start gap-3 h-auto py-4"
              onClick={() => navigate("/review")}
            >
              <CheckCircle2 className="h-5 w-5" />
              <div className="text-left">
                <p className="font-medium">Review Queue</p>
                <p className="text-xs text-muted-foreground">Validate extractions</p>
              </div>
            </Button>
            <Button 
              variant="outline" 
              className="justify-start gap-3 h-auto py-4"
              onClick={() => navigate("/process-journey")}
            >
              <GitBranch className="h-5 w-5" />
              <div className="text-left">
                <p className="font-medium">View Journey</p>
                <p className="text-xs text-muted-foreground">Processing pipeline</p>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
