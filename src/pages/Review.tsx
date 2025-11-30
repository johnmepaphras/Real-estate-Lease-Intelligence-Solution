import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  FileText,
  Building2,
  Calendar,
  DollarSign,
  ChevronLeft,
  ChevronRight,
  Save
} from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";

export default function Review() {
  const [currentDoc, setCurrentDoc] = useState(0);
  const { toast } = useToast();

  const documents = [
    {
      name: "Office_Lease_Amendment_Q1.pdf",
      confidence: 84,
      fields: {
        leaseId: { value: "LID-2024-0089", confidence: 95, status: "verified" },
        landlord: { value: "Property Holdings LLC", confidence: 78, status: "needs_review" },
        tenant: { value: "Tech Solutions Inc", confidence: 92, status: "verified" },
        commencementDate: { value: "2023-03-01", confidence: 88, status: "verified" },
        expiryDate: { value: "2028-02-28", confidence: 88, status: "verified" },
        rentableArea: { value: "8,500", confidence: 91, status: "verified" },
        baseRent: { value: "$22,950", confidence: 82, status: "needs_review" },
        escalation: { value: "3% annually", confidence: 76, status: "needs_review" },
      },
      clauses: [
        { name: "Assignment", status: "needs_review", confidence: 72 },
        { name: "Renewal Option", status: "verified", confidence: 94 },
        { name: "Termination", status: "needs_review", confidence: 68 },
      ]
    }
  ];

  const doc = documents[currentDoc];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "verified": return <CheckCircle2 className="h-4 w-4 text-success" />;
      case "needs_review": return <AlertTriangle className="h-4 w-4 text-warning" />;
      default: return <XCircle className="h-4 w-4 text-destructive" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "verified": return "bg-success/10 text-success border-success/20";
      case "needs_review": return "bg-warning/10 text-warning border-warning/20";
      default: return "bg-destructive/10 text-destructive border-destructive/20";
    }
  };

  const handleApprove = () => {
    toast({
      title: "Document Approved",
      description: "Extraction data has been validated and saved.",
    });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Review & Validate</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Verify AI-extracted data and approve for processing
          </p>
        </div>
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <Button variant="outline" size="icon" disabled={currentDoc === 0} className="h-9 w-9">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium px-2 md:px-3 whitespace-nowrap">
            {currentDoc + 1} / {documents.length}
          </span>
          <Button variant="outline" size="icon" disabled={currentDoc === documents.length - 1} className="h-9 w-9">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Document Viewer Placeholder */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  {doc.name}
                </CardTitle>
                <CardDescription>Review extracted fields below</CardDescription>
              </div>
              <Badge variant="outline" className="gap-1">
                Overall Confidence: {doc.confidence}%
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border bg-muted/30 aspect-[8.5/11] flex items-center justify-center">
              <div className="text-center space-y-2">
                <FileText className="h-16 w-16 mx-auto text-muted-foreground" />
                <p className="text-sm text-muted-foreground">PDF Viewer</p>
                <p className="text-xs text-muted-foreground">Document preview would appear here</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Extraction Review */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Key Information</CardTitle>
              <CardDescription>Verify extracted data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(doc.fields).map(([key, field]) => (
                <div 
                  key={key} 
                  className={`rounded-lg border p-3 ${getStatusColor(field.status)}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <Label className="text-xs font-medium capitalize">
                      {key.replace(/([A-Z])/g, " $1").trim()}
                    </Label>
                    <div className="flex items-center gap-1.5">
                      {getStatusIcon(field.status)}
                      <span className="text-xs font-semibold">{field.confidence}%</span>
                    </div>
                  </div>
                  <Input 
                    defaultValue={field.value}
                    className="h-8 text-sm bg-card"
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Clauses</CardTitle>
              <CardDescription>Review clause extractions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {doc.clauses.map((clause, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center gap-2">
                    {getStatusIcon(clause.status)}
                    <span className="text-sm font-medium">{clause.name}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {clause.confidence}%
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea 
                placeholder="Add any notes or observations..."
                className="min-h-[100px]"
              />
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button variant="outline" className="flex-1">
              <XCircle className="mr-2 h-4 w-4" />
              Reject
            </Button>
            <Button className="flex-1" onClick={handleApprove}>
              <CheckCircle2 className="mr-2 h-4 w-4" />
              Approve
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
