import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Zap, 
  Check,
  Settings,
  ExternalLink
} from "lucide-react";

export default function Integrations() {
  const integrations = [
    {
      name: "Yardi Voyager",
      description: "Commercial real estate property management",
      category: "Property Management",
      status: "connected",
      logo: "🏢"
    },
    {
      name: "MRI Software",
      description: "Real estate investment and property management",
      category: "Property Management",
      status: "connected",
      logo: "📊"
    },
    {
      name: "Salesforce",
      description: "CRM and customer relationship management",
      category: "CRM",
      status: "available",
      logo: "☁️"
    },
    {
      name: "QuickBooks",
      description: "Accounting and financial management",
      category: "Accounting",
      status: "available",
      logo: "💰"
    },
    {
      name: "DocuSign",
      description: "Electronic signature and document management",
      category: "Document Management",
      status: "connected",
      logo: "✍️"
    },
    {
      name: "Slack",
      description: "Team communication and notifications",
      category: "Communication",
      status: "available",
      logo: "💬"
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Integrations</h1>
          <p className="text-muted-foreground mt-1">
            Connect Revolv AI with your lease administration systems
          </p>
        </div>
      </div>

      {/* Integration Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {integrations.map((integration, index) => (
          <Card 
            key={integration.name}
            className="hover:shadow-lg transition-all duration-300 animate-fade-in-up"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl">{integration.logo}</div>
                  <div>
                    <CardTitle className="text-base">{integration.name}</CardTitle>
                    <CardDescription className="text-xs mt-1">
                      {integration.category}
                    </CardDescription>
                  </div>
                </div>
                <Badge 
                  variant={integration.status === "connected" ? "default" : "outline"}
                  className="gap-1"
                >
                  {integration.status === "connected" && <Check className="h-3 w-3" />}
                  {integration.status === "connected" ? "Connected" : "Available"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">{integration.description}</p>
              <div className="flex gap-2">
                {integration.status === "connected" ? (
                  <>
                    <Button variant="outline" size="sm" className="flex-1">
                      <Settings className="mr-2 h-4 w-4" />
                      Configure
                    </Button>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </>
                ) : (
                  <Button variant="outline" size="sm" className="w-full">
                    <Zap className="mr-2 h-4 w-4" />
                    Connect
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Workflow Automation */}
      <Card className="bg-gradient-accent text-white border-none">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-white" />
            <CardTitle className="text-white">Workflow Automation</CardTitle>
          </div>
          <CardDescription className="text-white/80">
            Set up automated workflows to sync extracted data with your systems
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-lg bg-white/10 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Check className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-white">Auto-sync completed extractions to Yardi</span>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-white/10 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Check className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-white">Send renewal alerts to Slack channels</span>
            </div>
            <div className="flex items-center gap-3 rounded-lg bg-white/10 p-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
                <Check className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm text-white">Export financial data to QuickBooks monthly</span>
            </div>
          </div>
          <Button variant="secondary" className="mt-4">
            Configure Workflows
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
