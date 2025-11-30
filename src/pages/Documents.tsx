import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  File, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Download, 
  Trash2,
  Calendar,
  Building2,
  DollarSign
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Documents() {
  const [searchQuery, setSearchQuery] = useState("");

  const documents = [
    {
      id: "DOC-001",
      name: "Retail_Lease_2024_Building_A.pdf",
      tenant: "Fashion Retail Corp",
      property: "Downtown Plaza",
      rentableArea: "5,000 sq ft",
      monthlyRent: "$12,500",
      commencementDate: "Jan 15, 2024",
      expiryDate: "Jan 14, 2029",
      status: "Completed",
      confidence: 96,
      uploadedDate: "2024-01-10"
    },
    {
      id: "DOC-002",
      name: "Office_Lease_Amendment_Q1.pdf",
      tenant: "Tech Solutions Inc",
      property: "Business Center North",
      rentableArea: "8,500 sq ft",
      monthlyRent: "$22,950",
      commencementDate: "Mar 1, 2023",
      expiryDate: "Feb 28, 2028",
      status: "Review",
      confidence: 84,
      uploadedDate: "2024-01-09"
    },
    {
      id: "DOC-003",
      name: "Industrial_Lease_Renewal.docx",
      tenant: "Manufacturing Co",
      property: "Industrial Park West",
      rentableArea: "25,000 sq ft",
      monthlyRent: "$37,500",
      commencementDate: "Jun 1, 2024",
      expiryDate: "May 31, 2029",
      status: "Completed",
      confidence: 98,
      uploadedDate: "2024-01-08"
    },
    {
      id: "DOC-004",
      name: "Multi_Tenant_Agreement_2024.pdf",
      tenant: "Healthcare Services LLC",
      property: "Medical Plaza",
      rentableArea: "12,000 sq ft",
      monthlyRent: "$28,800",
      commencementDate: "Apr 1, 2024",
      expiryDate: "Mar 31, 2034",
      status: "Processing",
      confidence: 67,
      uploadedDate: "2024-01-10"
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed": return "default";
      case "Review": return "secondary";
      case "Processing": return "outline";
      default: return "outline";
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "text-success";
    if (confidence >= 75) return "text-warning";
    return "text-destructive";
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Documents</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Manage and review all lease documents
          </p>
        </div>
        <Button className="gap-2 w-full sm:w-auto">
          <Filter className="h-4 w-4" />
          Filters
        </Button>
      </div>

      {/* Search and Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card className="md:col-span-4">
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by document name, tenant, property..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Documents Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base md:text-lg">All Documents</CardTitle>
          <CardDescription className="text-xs md:text-sm">
            {documents.length} total documents
          </CardDescription>
        </CardHeader>
        <CardContent className="overflow-x-auto -mx-6 sm:mx-0">
          <div className="min-w-[800px]">
            <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Document</TableHead>
                <TableHead>Tenant</TableHead>
                <TableHead>Property</TableHead>
                <TableHead>Area</TableHead>
                <TableHead>Monthly Rent</TableHead>
                <TableHead>Term</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents.map((doc) => (
                <TableRow key={doc.id} className="hover:bg-muted/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                        <File className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{doc.name}</p>
                        <p className="text-xs text-muted-foreground">{doc.id}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Building2 className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{doc.tenant}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{doc.property}</TableCell>
                  <TableCell className="text-sm">{doc.rentableArea}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm font-medium">{doc.monthlyRent}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div className="text-sm">
                        <p>{doc.commencementDate}</p>
                        <p className="text-xs text-muted-foreground">{doc.expiryDate}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(doc.status)}>
                      {doc.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className={`text-sm font-semibold ${getConfidenceColor(doc.confidence)}`}>
                      {doc.confidence}%
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="mr-2 h-4 w-4" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
