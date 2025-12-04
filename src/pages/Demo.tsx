import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Upload, FileText, Bot, CheckCircle2, Loader2, Building2, 
  Calendar, DollarSign, Users, MapPin, FileCheck, AlertCircle,
  Clock, ArrowRight, Sparkles, Brain, Eye, Shield
} from "lucide-react";
import leaseData from "@/data/lease_data.json";

type DemoStage = "upload" | "processing" | "results";

interface ProcessingStep {
  id: string;
  name: string;
  status: "pending" | "active" | "completed";
  progress: number;
  icon: React.ReactNode;
}

export default function Demo() {
  const [stage, setStage] = useState<DemoStage>("upload");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [processingSteps, setProcessingSteps] = useState<ProcessingStep[]>([
    { id: "ocr", name: "OCR & Text Extraction", status: "pending", progress: 0, icon: <Eye className="h-4 w-4" /> },
    { id: "layout", name: "Layout Analysis", status: "pending", progress: 0, icon: <FileText className="h-4 w-4" /> },
    { id: "agents", name: "AI Agents Processing", status: "pending", progress: 0, icon: <Bot className="h-4 w-4" /> },
    { id: "extraction", name: "Data Extraction", status: "pending", progress: 0, icon: <Brain className="h-4 w-4" /> },
    { id: "validation", name: "Validation & Scoring", status: "pending", progress: 0, icon: <Shield className="h-4 w-4" /> },
  ]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const startProcessing = () => {
    setStage("processing");
    simulateProcessing();
  };

  const simulateProcessing = () => {
    const stepDurations = [2000, 2500, 3000, 2500, 2000];
    let currentStep = 0;

    const processStep = (stepIndex: number) => {
      if (stepIndex >= processingSteps.length) {
        setTimeout(() => setStage("results"), 500);
        return;
      }

      setProcessingSteps(prev => prev.map((step, idx) => ({
        ...step,
        status: idx === stepIndex ? "active" : idx < stepIndex ? "completed" : "pending",
        progress: idx < stepIndex ? 100 : idx === stepIndex ? 0 : 0
      })));

      const progressInterval = setInterval(() => {
        setProcessingSteps(prev => {
          const newSteps = [...prev];
          if (newSteps[stepIndex].progress < 100) {
            newSteps[stepIndex].progress += 5;
          }
          return newSteps;
        });
      }, stepDurations[stepIndex] / 20);

      setTimeout(() => {
        clearInterval(progressInterval);
        setProcessingSteps(prev => prev.map((step, idx) => ({
          ...step,
          status: idx <= stepIndex ? "completed" : step.status,
          progress: idx <= stepIndex ? 100 : step.progress
        })));
        processStep(stepIndex + 1);
      }, stepDurations[stepIndex]);
    };

    processStep(0);
  };

  const resetDemo = () => {
    setStage("upload");
    setUploadedFile(null);
    setProcessingSteps(prev => prev.map(step => ({
      ...step,
      status: "pending",
      progress: 0
    })));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
            <Sparkles className="h-6 w-6 md:h-8 md:w-8 text-accent" />
            Revolv AI
          </h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Experience the AI-powered lease abstraction journey
          </p>
        </div>
        {stage !== "upload" && (
          <Button variant="outline" onClick={resetDemo}>
            Start New Demo
          </Button>
        )}
      </div>

      {/* Progress Indicator */}
      <div className="flex items-center justify-center gap-2 md:gap-4">
        {[
          { id: "upload", label: "Upload", icon: <Upload className="h-4 w-4" /> },
          { id: "processing", label: "Processing", icon: <Bot className="h-4 w-4" /> },
          { id: "results", label: "Results", icon: <CheckCircle2 className="h-4 w-4" /> },
        ].map((step, index) => (
          <div key={step.id} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all ${
              stage === step.id 
                ? "bg-accent text-white" 
                : ["upload", "processing", "results"].indexOf(stage) > index 
                  ? "bg-success/20 text-success"
                  : "bg-muted text-muted-foreground"
            }`}>
              {step.icon}
              <span className="text-sm font-medium hidden sm:inline">{step.label}</span>
            </div>
            {index < 2 && <ArrowRight className="h-4 w-4 text-muted-foreground" />}
          </div>
        ))}
      </div>

      {/* Upload Stage */}
      {stage === "upload" && (
        <Card className="max-w-2xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-xl md:text-2xl">Upload Lease Document</CardTitle>
            <CardDescription>
              Upload a PDF lease agreement to begin AI extraction
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <label
              htmlFor="demo-upload"
              className="group relative flex min-h-[200px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border transition-all hover:border-accent hover:bg-accent/5"
            >
              <input
                id="demo-upload"
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="sr-only"
              />
              <div className="flex flex-col items-center gap-3 text-center px-4">
                <div className="rounded-full bg-accent/10 p-4 group-hover:bg-accent/20 transition-colors">
                  <Upload className="h-10 w-10 text-accent" />
                </div>
                <div>
                  <p className="text-lg font-semibold">Drop PDF here or click to browse</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Supports lease agreements up to 20MB
                  </p>
                </div>
              </div>
            </label>

            {uploadedFile && (
              <div className="flex items-center gap-3 p-4 rounded-lg bg-success/10 border border-success/20">
                <FileText className="h-8 w-8 text-success" />
                <div className="flex-1">
                  <p className="font-medium">{uploadedFile.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
                <CheckCircle2 className="h-5 w-5 text-success" />
              </div>
            )}

            <Button 
              className="w-full" 
              size="lg" 
              disabled={!uploadedFile}
              onClick={startProcessing}
            >
              <Bot className="mr-2 h-5 w-5" />
              Start AI Extraction
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Processing Stage */}
      {stage === "processing" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-accent animate-pulse" />
                Agentic AI Processing
              </CardTitle>
              <CardDescription>
                Multiple AI agents working in parallel to extract lease data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {processingSteps.map((step, index) => (
                <div key={step.id} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        step.status === "completed" ? "bg-success/20 text-success" :
                        step.status === "active" ? "bg-accent/20 text-accent" :
                        "bg-muted text-muted-foreground"
                      }`}>
                        {step.icon}
                      </div>
                      <span className={`font-medium ${
                        step.status === "active" ? "text-accent" : ""
                      }`}>
                        {step.name}
                      </span>
                    </div>
                    {step.status === "completed" && (
                      <CheckCircle2 className="h-5 w-5 text-success" />
                    )}
                    {step.status === "active" && (
                      <Loader2 className="h-5 w-5 text-accent animate-spin" />
                    )}
                  </div>
                  {step.status !== "pending" && (
                    <Progress value={step.progress} className="h-2" />
                  )}
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="bg-card/50 border-accent/20">
            <CardHeader>
              <CardTitle className="text-base">Document Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-[3/4] bg-muted rounded-lg flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent" />
                <div className="text-center space-y-4 p-6">
                  <FileText className="h-16 w-16 text-accent mx-auto opacity-50" />
                  <div>
                    <p className="font-medium">{uploadedFile?.name}</p>
                    <p className="text-sm text-muted-foreground">Processing document...</p>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-accent">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm">AI agents analyzing content</span>
                  </div>
                </div>
                {/* Scanning animation effect */}
                <div className="absolute inset-x-0 h-1 bg-accent/50 animate-pulse" 
                     style={{ 
                       top: `${(processingSteps.filter(s => s.status === "completed").length / processingSteps.length) * 100}%`,
                       boxShadow: "0 0 20px hsl(var(--accent))"
                     }} 
                />
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Results Stage */}
      {stage === "results" && <ResultsDisplay data={leaseData} />}
    </div>
  );
}

function ResultsDisplay({ data }: { data: typeof leaseData }) {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Success Banner */}
      <Card className="bg-gradient-accent border-none text-white">
        <CardContent className="py-6">
          <div className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <div className="p-3 bg-white/20 rounded-full">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold">Extraction Complete!</h2>
              <p className="text-white/90">
                Successfully extracted {Object.keys(data).length} data fields from your lease document
              </p>
            </div>
            <Badge variant="secondary" className="md:ml-auto text-accent">
              98% Confidence
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Main Data Display */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="flex flex-wrap h-auto gap-1">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="parties">Parties</TabsTrigger>
          <TabsTrigger value="rent">Rent Schedule</TabsTrigger>
          <TabsTrigger value="terms">Terms & Options</TabsTrigger>
          <TabsTrigger value="responsibilities">Responsibilities</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <StatCard 
              icon={<Building2 className="h-5 w-5" />}
              label="Property"
              value={data.street_address}
              subValue={`${data.suite_or_floor}, ${data.city}, ${data.state_or_province}`}
            />
            <StatCard 
              icon={<Calendar className="h-5 w-5" />}
              label="Lease Term"
              value={`${data.initial_term_months} Months`}
              subValue={`Executed: ${data.execution_date}`}
            />
            <StatCard 
              icon={<DollarSign className="h-5 w-5" />}
              label="Starting Rent"
              value={`$${data.base_rent_schedule[0].amount.toLocaleString()}`}
              subValue="Monthly"
            />
            <StatCard 
              icon={<FileCheck className="h-5 w-5" />}
              label="Status"
              value={data.lease_status.split(" ")[0]}
              subValue={data.record_type}
              highlight
            />
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Document Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {data.primary_documents_abstracted}
              </p>
              <div className="p-4 bg-warning/10 border border-warning/20 rounded-lg">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Abstraction Notes</p>
                    <p className="text-sm text-muted-foreground mt-1">{data.abstracting_notes}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="parties" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Users className="h-5 w-5 text-accent" />
                  Landlord
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-lg">{data.landlord_name}</p>
                <div className="mt-4 space-y-2 text-sm">
                  <InfoRow label="Address" value={`${data.street_address}, ${data.suite_or_floor}`} />
                  <InfoRow label="City" value={`${data.city}, ${data.state_or_province}`} />
                  <InfoRow label="Country" value={data.country} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-primary" />
                  Tenant
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-semibold text-lg">{data.tenant_name}</p>
                <div className="mt-4 space-y-2 text-sm">
                  <InfoRow label="Organization" value={data.organization} />
                  <InfoRow label="Permitted Use" value={data.permitted_use} />
                  <InfoRow label="Broker" value={data.broker_details} />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Additional Details</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <InfoRow label="Guarantor" value={data.guarantor_details} />
                <InfoRow label="Owner Type" value={data.owner_type} />
                <InfoRow label="Master Lease" value={data.master_lease_indicator ? "Yes" : "No"} />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rent" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Base Rent Schedule</CardTitle>
              <CardDescription>Monthly rent amounts over the lease term</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.base_rent_schedule.map((schedule, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-accent font-bold">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{schedule.notes}</p>
                      <p className="text-sm text-muted-foreground">{schedule.frequency} payments</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-accent">${schedule.amount.toLocaleString()}</p>
                      <p className="text-sm text-muted-foreground">per month</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Security Deposit</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{data.security_deposit_amount}</p>
                <p className="text-sm text-muted-foreground mt-1">{data.security_deposit_details}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Operating Expenses</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-medium">{data.expense_stop_or_base_year}</p>
                <p className="text-sm text-muted-foreground mt-2">{data.operating_expense_details}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Other Recurring Charges</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {data.other_recurring_charges.map((charge, index) => (
                  <div key={index} className="flex flex-col md:flex-row md:items-center justify-between gap-2 p-3 border rounded-lg">
                    <div>
                      <p className="font-medium">{charge.charge_type}</p>
                      <p className="text-sm text-muted-foreground">{charge.comments}</p>
                    </div>
                    <div className="text-left md:text-right">
                      <Badge variant="outline">{charge.frequency}</Badge>
                      <p className="text-sm mt-1">Payee: {charge.payee}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="terms" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                  <Clock className="h-5 w-5 text-accent" />
                  Key Dates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <InfoRow label="Execution Date" value={data.execution_date} />
                <InfoRow label="Commencement" value={data.lease_commencement_date} />
                <InfoRow label="Rent Commencement" value={data.rent_commencement_date} />
                <InfoRow label="Expiration" value={data.lease_expiration_date} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Renewal Options</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{data.renewal_option_details}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Termination Options</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm">{data.termination_option_details}</p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Assignment & Subletting</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{data.assignment_sublet_details}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Default & Cure Periods</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{data.default_and_cure_periods}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Additional Terms</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Estoppel & SNDA</p>
                  <p className="text-sm mt-1">{data.estoppel_snda_details}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Landlord Right to Enter</p>
                  <p className="text-sm mt-1">{data.ll_right_to_enter}</p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">Surrender & Restoration</p>
                  <p className="text-sm mt-1">{data.surrender_restoration_terms}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="responsibilities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Responsibility Matrix</CardTitle>
              <CardDescription>
                LL = Landlord, T = Tenant
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {data.responsibility_matrix.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <span className="text-sm">{item.item}</span>
                    <Badge variant={item.responsibility === "LL" ? "default" : "secondary"}>
                      {item.responsibility === "LL" ? "Landlord" : "Tenant"}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function StatCard({ 
  icon, 
  label, 
  value, 
  subValue, 
  highlight = false 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  subValue?: string;
  highlight?: boolean;
}) {
  return (
    <Card className={highlight ? "border-success/50 bg-success/5" : ""}>
      <CardContent className="pt-6">
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-lg ${highlight ? "bg-success/20 text-success" : "bg-accent/20 text-accent"}`}>
            {icon}
          </div>
          <div className="min-w-0">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="font-semibold truncate">{value}</p>
            {subValue && <p className="text-xs text-muted-foreground truncate">{subValue}</p>}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium sm:text-right">{value}</span>
    </div>
  );
}
