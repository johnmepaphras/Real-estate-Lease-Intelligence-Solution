import { useState } from "react";
import {
  History,
  Search,
  Filter,
  Download,
  User,
  Clock,
  FileText,
  Edit,
  Eye,
  CheckCircle,
  AlertTriangle,
  Plus,
  Trash2,
  RefreshCw,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const mockAuditLogs = [
  {
    id: "AUD-001",
    timestamp: "2024-02-15 14:32:45",
    user: "Sarah Johnson",
    role: "Lease Administrator",
    action: "UPDATE",
    entity: "Lease Agreement",
    leaseId: "LSE-2024-001",
    property: "4660 Sweetwater Boulevard, Suite 110",
    field: "Base Rent - Months 21-40",
    oldValue: "$9,800.00",
    newValue: "$10,117.33",
    reason: "Rent escalation per lease terms",
    ipAddress: "192.168.1.45",
  },
  {
    id: "AUD-002",
    timestamp: "2024-02-15 11:18:22",
    user: "Michael Chen",
    role: "Senior Analyst",
    action: "APPROVE",
    entity: "Rent Schedule",
    leaseId: "LSE-2024-001",
    property: "4660 Sweetwater Boulevard, Suite 110",
    field: "Base Rent Schedule",
    oldValue: "Pending Review",
    newValue: "Approved",
    reason: "Verified against original lease document",
    ipAddress: "192.168.1.78",
  },
  {
    id: "AUD-003",
    timestamp: "2024-02-14 16:45:00",
    user: "Emily Rodriguez",
    role: "Lease Administrator",
    action: "CREATE",
    entity: "Lease Record",
    leaseId: "LSE-2024-001",
    property: "4660 Sweetwater Boulevard, Suite 110",
    field: "New Lease Entry",
    oldValue: "-",
    newValue: "ABC Corporation Lease Created",
    reason: "Initial abstraction from uploaded document",
    ipAddress: "192.168.1.32",
  },
  {
    id: "AUD-004",
    timestamp: "2024-02-14 15:30:12",
    user: "David Park",
    role: "QA Reviewer",
    action: "VIEW",
    entity: "Lease Document",
    leaseId: "LSE-2024-001",
    property: "4660 Sweetwater Boulevard, Suite 110",
    field: "Full Document",
    oldValue: "-",
    newValue: "-",
    reason: "Quality assurance review",
    ipAddress: "192.168.1.91",
  },
  {
    id: "AUD-005",
    timestamp: "2024-02-14 14:22:33",
    user: "Sarah Johnson",
    role: "Lease Administrator",
    action: "UPDATE",
    entity: "Tenant Information",
    leaseId: "LSE-2024-001",
    property: "4660 Sweetwater Boulevard, Suite 110",
    field: "Tenant Name",
    oldValue: "ABC Corp",
    newValue: "ABC Corporation",
    reason: "Corrected to match legal entity name",
    ipAddress: "192.168.1.45",
  },
  {
    id: "AUD-006",
    timestamp: "2024-02-13 09:15:00",
    user: "Jennifer Lee",
    role: "Admin Manager",
    action: "EXPORT",
    entity: "Lease Report",
    leaseId: "LSE-2024-001",
    property: "4660 Sweetwater Boulevard, Suite 110",
    field: "Full Abstraction",
    oldValue: "-",
    newValue: "PDF Export",
    reason: "Client reporting requirement",
    ipAddress: "192.168.1.55",
  },
  {
    id: "AUD-007",
    timestamp: "2024-02-12 17:45:22",
    user: "Michael Chen",
    role: "Senior Analyst",
    action: "FLAG",
    entity: "Lease Clause",
    leaseId: "LSE-2024-001",
    property: "4660 Sweetwater Boulevard, Suite 110",
    field: "Renewal Option",
    oldValue: "-",
    newValue: "Flagged for Review",
    reason: "Fair market rent clause needs legal review",
    ipAddress: "192.168.1.78",
  },
  {
    id: "AUD-008",
    timestamp: "2024-02-12 10:30:00",
    user: "Emily Rodriguez",
    role: "Lease Administrator",
    action: "UPDATE",
    entity: "Operating Expenses",
    leaseId: "LSE-2024-001",
    property: "4660 Sweetwater Boulevard, Suite 110",
    field: "Base Year",
    oldValue: "2023",
    newValue: "2024",
    reason: "Updated per lease execution date",
    ipAddress: "192.168.1.32",
  },
];

const actionIcons: Record<string, React.ReactNode> = {
  CREATE: <Plus className="h-4 w-4" />,
  UPDATE: <Edit className="h-4 w-4" />,
  DELETE: <Trash2 className="h-4 w-4" />,
  VIEW: <Eye className="h-4 w-4" />,
  APPROVE: <CheckCircle className="h-4 w-4" />,
  FLAG: <AlertTriangle className="h-4 w-4" />,
  EXPORT: <Download className="h-4 w-4" />,
};

const actionColors: Record<string, string> = {
  CREATE: "bg-green-500/10 text-green-500 border-green-500/20",
  UPDATE: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  DELETE: "bg-red-500/10 text-red-500 border-red-500/20",
  VIEW: "bg-gray-500/10 text-gray-500 border-gray-500/20",
  APPROVE: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
  FLAG: "bg-amber-500/10 text-amber-500 border-amber-500/20",
  EXPORT: "bg-purple-500/10 text-purple-500 border-purple-500/20",
};

const AuditLogs = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [actionFilter, setActionFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("all");

  const filteredLogs = mockAuditLogs.filter((log) => {
    const matchesSearch =
      log.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.field.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesAction = actionFilter === "all" || log.action === actionFilter;
    const matchesUser = userFilter === "all" || log.user === userFilter;
    return matchesSearch && matchesAction && matchesUser;
  });

  const uniqueUsers = [...new Set(mockAuditLogs.map((log) => log.user))];

  const stats = {
    total: mockAuditLogs.length,
    updates: mockAuditLogs.filter((l) => l.action === "UPDATE").length,
    approvals: mockAuditLogs.filter((l) => l.action === "APPROVE").length,
    flags: mockAuditLogs.filter((l) => l.action === "FLAG").length,
  };

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight flex items-center gap-2">
            <History className="h-6 w-6 md:h-8 md:w-8 text-accent" />
            Audit Logs
          </h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            Complete audit trail of all lease administration activities
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <Card className="bg-card/50 backdrop-blur">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Actions</p>
                <p className="text-xl font-bold">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Edit className="h-5 w-5 text-blue-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Updates</p>
                <p className="text-xl font-bold">{stats.updates}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10">
                <CheckCircle className="h-5 w-5 text-emerald-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Approvals</p>
                <p className="text-xl font-bold">{stats.approvals}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card/50 backdrop-blur">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-500/10">
                <AlertTriangle className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Flags</p>
                <p className="text-xl font-bold">{stats.flags}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-card/50 backdrop-blur">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by property, user, or field..."
                className="pl-9"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Action Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="CREATE">Create</SelectItem>
                <SelectItem value="UPDATE">Update</SelectItem>
                <SelectItem value="DELETE">Delete</SelectItem>
                <SelectItem value="VIEW">View</SelectItem>
                <SelectItem value="APPROVE">Approve</SelectItem>
                <SelectItem value="FLAG">Flag</SelectItem>
                <SelectItem value="EXPORT">Export</SelectItem>
              </SelectContent>
            </Select>
            <Select value={userFilter} onValueChange={setUserFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <User className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Team Member" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Members</SelectItem>
                {uniqueUsers.map((user) => (
                  <SelectItem key={user} value={user}>
                    {user}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Audit Log Table */}
      <Card className="bg-card/50 backdrop-blur">
        <CardHeader className="pb-3">
          <CardTitle className="text-base md:text-lg flex items-center gap-2">
            <Clock className="h-5 w-5 text-accent" />
            Activity Timeline
            <Badge variant="secondary" className="ml-2">
              {filteredLogs.length} records
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[140px]">Timestamp</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead className="w-[100px]">Action</TableHead>
                  <TableHead>Entity / Field</TableHead>
                  <TableHead className="hidden lg:table-cell">Changes</TableHead>
                  <TableHead className="w-[80px]">Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredLogs.map((log) => (
                  <TableRow key={log.id} className="group">
                    <TableCell className="font-mono text-xs">
                      {log.timestamp}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                          <User className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium text-sm">{log.user}</p>
                          <p className="text-xs text-muted-foreground">
                            {log.role}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={`${actionColors[log.action]} flex items-center gap-1 w-fit`}
                      >
                        {actionIcons[log.action]}
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{log.entity}</p>
                        <p className="text-xs text-muted-foreground">
                          {log.field}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="hidden lg:table-cell">
                      {log.oldValue !== "-" && log.newValue !== "-" ? (
                        <div className="flex items-center gap-2 text-xs">
                          <span className="px-2 py-1 rounded bg-red-500/10 text-red-400 line-through">
                            {log.oldValue}
                          </span>
                          <span>→</span>
                          <span className="px-2 py-1 rounded bg-green-500/10 text-green-400">
                            {log.newValue}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {log.newValue !== "-" ? log.newValue : "View only"}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-lg">
                          <DialogHeader>
                            <DialogTitle className="flex items-center gap-2">
                              <History className="h-5 w-5" />
                              Audit Log Details
                            </DialogTitle>
                          </DialogHeader>
                          <ScrollArea className="max-h-[60vh]">
                            <div className="space-y-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-xs text-muted-foreground">
                                    Log ID
                                  </p>
                                  <p className="font-mono text-sm">{log.id}</p>
                                </div>
                                <div>
                                  <p className="text-xs text-muted-foreground">
                                    Timestamp
                                  </p>
                                  <p className="font-mono text-sm">
                                    {log.timestamp}
                                  </p>
                                </div>
                              </div>
                              <Separator />
                              <div>
                                <p className="text-xs text-muted-foreground mb-1">
                                  User
                                </p>
                                <div className="flex items-center gap-2">
                                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <User className="h-5 w-5 text-primary" />
                                  </div>
                                  <div>
                                    <p className="font-medium">{log.user}</p>
                                    <p className="text-sm text-muted-foreground">
                                      {log.role}
                                    </p>
                                  </div>
                                </div>
                              </div>
                              <Separator />
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-xs text-muted-foreground">
                                    Action
                                  </p>
                                  <Badge
                                    variant="outline"
                                    className={`${actionColors[log.action]} mt-1`}
                                  >
                                    {actionIcons[log.action]}
                                    <span className="ml-1">{log.action}</span>
                                  </Badge>
                                </div>
                                <div>
                                  <p className="text-xs text-muted-foreground">
                                    Entity
                                  </p>
                                  <p className="font-medium">{log.entity}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">
                                  Property
                                </p>
                                <p className="text-sm">{log.property}</p>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">
                                  Field Modified
                                </p>
                                <p className="font-medium">{log.field}</p>
                              </div>
                              <Separator />
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-xs text-muted-foreground">
                                    Previous Value
                                  </p>
                                  <p className="px-2 py-1 rounded bg-red-500/10 text-red-400 text-sm mt-1 inline-block">
                                    {log.oldValue}
                                  </p>
                                </div>
                                <div>
                                  <p className="text-xs text-muted-foreground">
                                    New Value
                                  </p>
                                  <p className="px-2 py-1 rounded bg-green-500/10 text-green-400 text-sm mt-1 inline-block">
                                    {log.newValue}
                                  </p>
                                </div>
                              </div>
                              <div>
                                <p className="text-xs text-muted-foreground">
                                  Reason / Notes
                                </p>
                                <p className="text-sm bg-muted/50 p-2 rounded mt-1">
                                  {log.reason}
                                </p>
                              </div>
                              <Separator />
                              <div className="grid grid-cols-2 gap-4 text-xs">
                                <div>
                                  <p className="text-muted-foreground">
                                    Lease ID
                                  </p>
                                  <p className="font-mono">{log.leaseId}</p>
                                </div>
                                <div>
                                  <p className="text-muted-foreground">
                                    IP Address
                                  </p>
                                  <p className="font-mono">{log.ipAddress}</p>
                                </div>
                              </div>
                            </div>
                          </ScrollArea>
                        </DialogContent>
                      </Dialog>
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
};

export default AuditLogs;
