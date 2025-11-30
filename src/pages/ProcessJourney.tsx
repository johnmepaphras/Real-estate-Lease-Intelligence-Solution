import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload,
  FileText,
  Eye,
  Layers,
  Brain,
  CheckCircle2,
  AlertTriangle,
  Download,
  Database,
  Zap,
  ArrowRight,
  Play,
  Clock,
  Activity,
  FileCheck
} from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_DOCUMENT = {
  name: "Commercial_Lease_2024_RetailSpace.pdf",
  size: "2.4 MB",
  pages: 42,
  uploadTime: "2024-01-15 10:30:45",
};

const PROCESSING_STAGES = [
  {
    id: 1,
    title: "Document Upload",
    icon: Upload,
    description: "Secure file transfer and validation",
    duration: "2s",
    status: "completed",
    details: [
      "File format validation (PDF)",
      "Size check: 2.4 MB",
      "Virus scan completed",
      "Metadata extracted: 42 pages",
    ],
    output: {
      fileId: "DOC-2024-0156",
      storagePath: "s3://revolv-ai/uploads/2024/01/",
      checksum: "a3f7b9c2...",
    }
  },
  {
    id: 2,
    title: "OCR & Preprocessing",
    icon: FileText,
    description: "Text extraction and layout analysis",
    duration: "45s",
    status: "completed",
    details: [
      "OCR engine: AWS Textract",
      "Text confidence: 98.4%",
      "Tables detected: 8",
      "Signatures identified: 3",
    ],
    output: {
      totalChars: "124,567",
      tables: 8,
      images: 12,
      ocrConfidence: "98.4%",
    }
  },
  {
    id: 3,
    title: "Layout Analysis",
    icon: Layers,
    description: "Document structure identification",
    duration: "18s",
    status: "completed",
    details: [
      "Page segmentation completed",
      "Headers/footers identified",
      "Clause boundaries detected: 34",
      "Payment schedules extracted",
    ],
    output: {
      sections: 12,
      clauses: 34,
      schedules: 3,
      exhibits: 4,
    }
  },
  {
    id: 4,
    title: "AI Extraction",
    icon: Brain,
    description: "Multi-agent extraction process",
    duration: "1m 24s",
    status: "processing",
    details: [
      "Template Agent: Dates, amounts extracted",
      "LLM Agent: Semantic field extraction",
      "Table Agent: Rent schedules parsed",
      "RAG Agent: Cross-referencing clauses",
    ],
    agents: [
      { name: "Template Agent", status: "completed", fields: 12 },
      { name: "LLM Extraction Agent", status: "completed", fields: 28 },
      { name: "Table Parser Agent", status: "completed", tables: 8 },
      { name: "RAG QA Agent", status: "processing", queries: 15 },
      { name: "Validation Agent", status: "queued", checks: 0 },
    ],
    output: {
      fieldsExtracted: 52,
      clausesProcessed: 34,
      confidence: "89.2%",
    }
  },
  {
    id: 5,
    title: "Validation & Scoring",
    icon: CheckCircle2,
    description: "Confidence analysis and quality checks",
    duration: "12s",
    status: "queued",
    details: [
      "Cross-field validation",
      "Confidence threshold analysis",
      "Anomaly detection",
      "Review routing decision",
    ],
    thresholds: [
      { field: "High Confidence (≥90%)", count: 42, action: "Auto-approve" },
      { field: "Medium (75-89%)", count: 8, action: "Quick review" },
      { field: "Low (<75%)", count: 2, action: "Full review" },
    ],
  },
  {
    id: 6,
    title: "Human Review",
    icon: Eye,
    description: "Manual validation for low-confidence fields",
    duration: "~5m",
    status: "pending",
    details: [
      "10 fields flagged for review",
      "Reviewer assigned: Sarah Chen",
      "Average review time: 3-7 minutes",
      "Review queue position: #2",
    ],
    reviewItems: [
      { field: "Base Rent Escalation", confidence: 76, priority: "high" },
      { field: "CAM Pass-Through Type", confidence: 68, priority: "medium" },
    ],
  },
  {
    id: 7,
    title: "Final Output",
    icon: FileCheck,
    description: "Structured data export and integration",
    duration: "5s",
    status: "pending",
    details: [
      "JSON schema generation",
      "Export to integrated systems",
      "Audit trail creation",
      "Notification dispatch",
    ],
    integrations: [
      { system: "Yardi Voyager", status: "ready" },
      { system: "Internal Database", status: "ready" },
      { system: "Slack Notification", status: "ready" },
    ],
  },
];

export default function ProcessJourney() {
  const [selectedStage, setSelectedStage] = useState(4);
  const [isAnimating, setIsAnimating] = useState(false);

  const currentStage = PROCESSING_STAGES[selectedStage - 1];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "text-success";
      case "processing": return "text-warning";
      case "queued": return "text-muted-foreground";
      case "pending": return "text-muted-foreground";
      default: return "text-muted-foreground";
    }
  };

  const getStatusBg = (status: string) => {
    switch (status) {
      case "completed": return "bg-success/10 border-success/20";
      case "processing": return "bg-warning/10 border-warning/20";
      case "queued": return "bg-muted/50 border-muted";
      case "pending": return "bg-muted/50 border-muted";
      default: return "bg-muted/50 border-muted";
    }
  };

  const simulateProcessing = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 2000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Processing Journey</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Live view of document processing pipeline
          </p>
        </div>
        <Button onClick={simulateProcessing} className="gap-2 w-full sm:w-auto">
          <Play className="h-4 w-4" />
          Simulate
        </Button>
      </div>

      {/* Document Info Card */}
      <Card className="border-accent/50 bg-gradient-subtle">
        <CardContent className="pt-4 md:pt-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3 md:gap-4 min-w-0">
              <div className="flex h-12 w-12 md:h-14 md:w-14 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                <FileText className="h-6 w-6 md:h-7 md:w-7 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-base md:text-lg truncate">{MOCK_DOCUMENT.name}</h3>
                <p className="text-xs md:text-sm text-muted-foreground">
                  {MOCK_DOCUMENT.size} • {MOCK_DOCUMENT.pages} pages
                </p>
                <p className="text-xs text-muted-foreground md:hidden">
                  Uploaded: {MOCK_DOCUMENT.uploadTime.split(' ')[0]}
                </p>
                <p className="text-xs text-muted-foreground hidden md:block">
                  Uploaded: {MOCK_DOCUMENT.uploadTime}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 md:block md:text-right">
              <Badge variant="outline" className="gap-1 md:mb-2">
                <Activity className="h-3 w-3 animate-pulse" />
                Stage 4 of 7
              </Badge>
              <Progress value={57} className="w-full md:w-40 h-2" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Processing Pipeline */}
      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Stage List */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-base md:text-lg">Processing Stages</CardTitle>
              <CardDescription className="text-xs md:text-sm">Click to view details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {PROCESSING_STAGES.map((stage, index) => (
                <div key={stage.id}>
                  <button
                    onClick={() => setSelectedStage(stage.id)}
                    className={cn(
                      "w-full flex items-center gap-3 rounded-lg border p-3 text-left transition-all hover:bg-muted/50",
                      selectedStage === stage.id && "bg-accent/10 border-accent",
                      getStatusBg(stage.status)
                    )}
                  >
                    <div className={cn(
                      "flex h-10 w-10 items-center justify-center rounded-lg",
                      stage.status === "completed" ? "bg-success/20" :
                      stage.status === "processing" ? "bg-warning/20" :
                      "bg-muted"
                    )}>
                      <stage.icon className={cn(
                        "h-5 w-5",
                        getStatusColor(stage.status)
                      )} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{stage.title}</p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs text-muted-foreground">{stage.duration}</span>
                        {stage.status === "completed" && (
                          <CheckCircle2 className="h-3 w-3 text-success" />
                        )}
                        {stage.status === "processing" && (
                          <Activity className="h-3 w-3 text-warning animate-pulse" />
                        )}
                      </div>
                    </div>
                    {selectedStage === stage.id && (
                      <ArrowRight className="h-4 w-4 text-accent" />
                    )}
                  </button>
                  {index < PROCESSING_STAGES.length - 1 && (
                    <div className="ml-8 h-4 w-0.5 bg-border" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Stage Details */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "p-3 rounded-xl",
                    currentStage.status === "completed" ? "bg-success/20" :
                    currentStage.status === "processing" ? "bg-warning/20" :
                    "bg-muted"
                  )}>
                    <currentStage.icon className={cn(
                      "h-6 w-6",
                      getStatusColor(currentStage.status)
                    )} />
                  </div>
                  <div>
                    <CardTitle>{currentStage.title}</CardTitle>
                    <CardDescription>{currentStage.description}</CardDescription>
                  </div>
                </div>
                <Badge 
                  variant={currentStage.status === "completed" ? "default" : "outline"}
                  className="gap-1"
                >
                  {currentStage.status === "processing" && (
                    <Clock className="h-3 w-3 animate-spin" />
                  )}
                  {currentStage.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Processing Details */}
              <div>
                <h4 className="text-sm font-semibold mb-3">Processing Steps</h4>
                <div className="space-y-2">
                  {currentStage.details.map((detail, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-3 rounded-lg border bg-card p-3"
                    >
                      <CheckCircle2 className="h-4 w-4 text-success mt-0.5" />
                      <span className="text-sm flex-1">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Agent Status (for AI Extraction stage) */}
              {currentStage.agents && (
                <div>
                  <h4 className="text-sm font-semibold mb-3">AI Agents</h4>
                  <div className="space-y-2">
                    {currentStage.agents.map((agent, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <Brain className={cn(
                            "h-4 w-4",
                            agent.status === "completed" ? "text-success" :
                            agent.status === "processing" ? "text-warning animate-pulse" :
                            "text-muted-foreground"
                          )} />
                          <span className="text-sm font-medium">{agent.name}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground">
                            {agent.fields && `${agent.fields} fields`}
                            {agent.tables && `${agent.tables} tables`}
                            {agent.queries && `${agent.queries} queries`}
                            {agent.checks && `${agent.checks} checks`}
                          </span>
                          <Badge
                            variant={agent.status === "completed" ? "default" : "outline"}
                            className="text-xs"
                          >
                            {agent.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Validation Thresholds */}
              {currentStage.thresholds && (
                <div>
                  <h4 className="text-sm font-semibold mb-3">Confidence Analysis</h4>
                  <div className="space-y-2">
                    {currentStage.thresholds.map((threshold, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div>
                          <p className="text-sm font-medium">{threshold.field}</p>
                          <p className="text-xs text-muted-foreground">{threshold.action}</p>
                        </div>
                        <Badge variant="outline" className="text-lg font-bold">
                          {threshold.count}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Review Items */}
              {currentStage.reviewItems && (
                <div>
                  <h4 className="text-sm font-semibold mb-3">Items for Review</h4>
                  <div className="space-y-2">
                    {currentStage.reviewItems.map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border border-warning/50 bg-warning/5 p-3"
                      >
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="h-4 w-4 text-warning" />
                          <span className="text-sm font-medium">{item.field}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-xs text-muted-foreground">
                            {item.confidence}% confidence
                          </span>
                          <Badge variant="outline">
                            {item.priority}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Integration Status */}
              {currentStage.integrations && (
                <div>
                  <h4 className="text-sm font-semibold mb-3">Export Destinations</h4>
                  <div className="space-y-2">
                    {currentStage.integrations.map((integration, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between rounded-lg border p-3"
                      >
                        <div className="flex items-center gap-3">
                          <Database className="h-4 w-4 text-primary" />
                          <span className="text-sm font-medium">{integration.system}</span>
                        </div>
                        <Badge variant="default">{integration.status}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Output Summary */}
              {currentStage.output && (
                <Card className="bg-muted/50">
                  <CardHeader>
                    <CardTitle className="text-sm">Stage Output</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(currentStage.output).map(([key, value]) => (
                        <div key={key} className="space-y-1">
                          <p className="text-xs text-muted-foreground capitalize">
                            {key.replace(/([A-Z])/g, " $1").trim()}
                          </p>
                          <p className="text-sm font-semibold">{value}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>

          {/* Timeline Summary */}
          <Card className="bg-gradient-accent text-white border-none">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Zap className="h-5 w-5" />
                <CardTitle className="text-white text-base md:text-lg">Processing Timeline</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3 md:gap-4">
                <div>
                  <p className="text-xs md:text-sm text-white/80">Total Time</p>
                  <p className="text-xl md:text-2xl font-bold text-white mt-1">3m 46s</p>
                </div>
                <div>
                  <p className="text-xs md:text-sm text-white/80">Automated</p>
                  <p className="text-xl md:text-2xl font-bold text-white mt-1">92%</p>
                </div>
                <div>
                  <p className="text-xs md:text-sm text-white/80">Est. Complete</p>
                  <p className="text-xl md:text-2xl font-bold text-white mt-1">5m 12s</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
