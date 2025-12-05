import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Search,
  Filter,
  Download,
  Eye,
  Shield,
  Upload,
  FileText,
  LogIn,
  LogOut,
  RefreshCw,
  Trash2,
  Activity,
  Clock,
  Globe,
  Server,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from "lucide-react";

// Mock API audit log data based on the OpenAPI spec
const mockApiLogs = [
  {
    id: "log-001",
    timestamp: "2024-01-15T14:32:45.123Z",
    method: "POST",
    endpoint: "/api/v1/auth/login",
    tag: "Authentication",
    statusCode: 200,
    responseTime: 145,
    userId: "usr_8a2b3c4d",
    username: "john.smith",
    ipAddress: "192.168.1.105",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
    requestBody: { username: "john.smith", password: "***" },
    responseBody: { access_token: "eyJ...", refresh_token: "eyJ...", token_type: "bearer" },
    success: true,
  },
  {
    id: "log-002",
    timestamp: "2024-01-15T14:33:12.456Z",
    method: "POST",
    endpoint: "/api/v1/files/upload",
    tag: "File Management",
    statusCode: 201,
    responseTime: 2340,
    userId: "usr_8a2b3c4d",
    username: "john.smith",
    ipAddress: "192.168.1.105",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
    requestBody: { filename: "lease_agreement_2024.pdf", size: "2.4MB" },
    responseBody: { file_id: "file_xyz789", status: "uploaded" },
    success: true,
  },
  {
    id: "log-003",
    timestamp: "2024-01-15T14:33:45.789Z",
    method: "POST",
    endpoint: "/api/v1/process/extract",
    tag: "Document Processing",
    statusCode: 202,
    responseTime: 89,
    userId: "usr_8a2b3c4d",
    username: "john.smith",
    ipAddress: "192.168.1.105",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
    requestBody: { file_id: "file_xyz789", extraction_type: "lease_data" },
    responseBody: { job_id: "job_abc123", status: "processing" },
    success: true,
  },
  {
    id: "log-004",
    timestamp: "2024-01-15T14:35:22.321Z",
    method: "GET",
    endpoint: "/api/v1/process/job_abc123/status",
    tag: "Document Processing",
    statusCode: 200,
    responseTime: 34,
    userId: "usr_8a2b3c4d",
    username: "john.smith",
    ipAddress: "192.168.1.105",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
    requestBody: null,
    responseBody: { job_id: "job_abc123", status: "completed", progress: 100 },
    success: true,
  },
  {
    id: "log-005",
    timestamp: "2024-01-15T14:40:11.654Z",
    method: "POST",
    endpoint: "/api/v1/auth/refresh",
    tag: "Authentication",
    statusCode: 200,
    responseTime: 67,
    userId: "usr_5e6f7g8h",
    username: "sarah.jones",
    ipAddress: "10.0.0.55",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15",
    requestBody: { refresh_token: "eyJ..." },
    responseBody: { access_token: "eyJ...", token_type: "bearer" },
    success: true,
  },
  {
    id: "log-006",
    timestamp: "2024-01-15T14:42:33.987Z",
    method: "GET",
    endpoint: "/api/v1/files",
    tag: "File Management",
    statusCode: 200,
    responseTime: 156,
    userId: "usr_5e6f7g8h",
    username: "sarah.jones",
    ipAddress: "10.0.0.55",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15",
    requestBody: null,
    responseBody: { files: ["file_001", "file_002", "file_003"], total: 3 },
    success: true,
  },
  {
    id: "log-007",
    timestamp: "2024-01-15T14:45:00.111Z",
    method: "POST",
    endpoint: "/api/v1/auth/login",
    tag: "Authentication",
    statusCode: 401,
    responseTime: 89,
    userId: null,
    username: "unknown",
    ipAddress: "203.0.113.42",
    userAgent: "curl/7.79.1",
    requestBody: { username: "admin", password: "***" },
    responseBody: { detail: "Invalid credentials" },
    success: false,
  },
  {
    id: "log-008",
    timestamp: "2024-01-15T14:48:22.444Z",
    method: "DELETE",
    endpoint: "/api/v1/files/file_old001",
    tag: "File Management",
    statusCode: 200,
    responseTime: 234,
    userId: "usr_1a2b3c4d",
    username: "admin.user",
    ipAddress: "192.168.1.1",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Edge/120.0.0.0",
    requestBody: null,
    responseBody: { message: "File deleted successfully" },
    success: true,
  },
  {
    id: "log-009",
    timestamp: "2024-01-15T14:50:15.777Z",
    method: "POST",
    endpoint: "/api/v1/process/convert",
    tag: "Document Processing",
    statusCode: 422,
    responseTime: 45,
    userId: "usr_5e6f7g8h",
    username: "sarah.jones",
    ipAddress: "10.0.0.55",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15",
    requestBody: { file_id: "invalid_id", output_format: "markdown" },
    responseBody: { detail: "File not found" },
    success: false,
  },
  {
    id: "log-010",
    timestamp: "2024-01-15T14:52:30.999Z",
    method: "POST",
    endpoint: "/api/v1/auth/logout",
    tag: "Authentication",
    statusCode: 200,
    responseTime: 28,
    userId: "usr_8a2b3c4d",
    username: "john.smith",
    ipAddress: "192.168.1.105",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0",
    requestBody: null,
    responseBody: { message: "Successfully logged out" },
    success: true,
  },
  {
    id: "log-011",
    timestamp: "2024-01-15T14:55:45.222Z",
    method: "POST",
    endpoint: "/api/v1/auth/register",
    tag: "Authentication",
    statusCode: 201,
    responseTime: 312,
    userId: "usr_new001",
    username: "new.user",
    ipAddress: "172.16.0.100",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0) Mobile/15E148",
    requestBody: { username: "new.user", email: "new@example.com", full_name: "New User" },
    responseBody: { id: "usr_new001", username: "new.user", email: "new@example.com" },
    success: true,
  },
  {
    id: "log-012",
    timestamp: "2024-01-15T15:00:00.333Z",
    method: "GET",
    endpoint: "/api/v1/files/file_xyz789/download",
    tag: "File Management",
    statusCode: 200,
    responseTime: 1890,
    userId: "usr_5e6f7g8h",
    username: "sarah.jones",
    ipAddress: "10.0.0.55",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Safari/605.1.15",
    requestBody: null,
    responseBody: { downloaded: true, file_size: "2.4MB" },
    success: true,
  },
];

const getMethodColor = (method: string) => {
  switch (method) {
    case "GET": return "bg-blue-500/20 text-blue-400 border-blue-500/30";
    case "POST": return "bg-green-500/20 text-green-400 border-green-500/30";
    case "PUT": return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
    case "DELETE": return "bg-red-500/20 text-red-400 border-red-500/30";
    default: return "bg-muted text-muted-foreground";
  }
};

const getStatusColor = (code: number) => {
  if (code >= 200 && code < 300) return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
  if (code >= 400 && code < 500) return "bg-amber-500/20 text-amber-400 border-amber-500/30";
  if (code >= 500) return "bg-red-500/20 text-red-400 border-red-500/30";
  return "bg-muted text-muted-foreground";
};

const getTagIcon = (tag: string) => {
  switch (tag) {
    case "Authentication": return <Shield className="h-4 w-4" />;
    case "File Management": return <FileText className="h-4 w-4" />;
    case "Document Processing": return <Activity className="h-4 w-4" />;
    default: return <Server className="h-4 w-4" />;
  }
};

const getEndpointIcon = (endpoint: string) => {
  if (endpoint.includes("login")) return <LogIn className="h-4 w-4 text-green-400" />;
  if (endpoint.includes("logout")) return <LogOut className="h-4 w-4 text-orange-400" />;
  if (endpoint.includes("refresh")) return <RefreshCw className="h-4 w-4 text-blue-400" />;
  if (endpoint.includes("register")) return <Shield className="h-4 w-4 text-purple-400" />;
  if (endpoint.includes("upload")) return <Upload className="h-4 w-4 text-cyan-400" />;
  if (endpoint.includes("download")) return <Download className="h-4 w-4 text-teal-400" />;
  if (endpoint.includes("delete")) return <Trash2 className="h-4 w-4 text-red-400" />;
  if (endpoint.includes("process") || endpoint.includes("extract") || endpoint.includes("convert")) 
    return <Activity className="h-4 w-4 text-violet-400" />;
  return <Globe className="h-4 w-4 text-muted-foreground" />;
};

const formatTimestamp = (timestamp: string) => {
  return new Date(timestamp).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

export default function ApiAuditLogs() {
  const [searchTerm, setSearchTerm] = useState("");
  const [methodFilter, setMethodFilter] = useState("all");
  const [tagFilter, setTagFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const filteredLogs = mockApiLogs.filter((log) => {
    const matchesSearch =
      log.endpoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.ipAddress.includes(searchTerm);
    const matchesMethod = methodFilter === "all" || log.method === methodFilter;
    const matchesTag = tagFilter === "all" || log.tag === tagFilter;
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "success" && log.success) ||
      (statusFilter === "error" && !log.success);
    return matchesSearch && matchesMethod && matchesTag && matchesStatus;
  });

  const stats = {
    total: mockApiLogs.length,
    success: mockApiLogs.filter((l) => l.success).length,
    errors: mockApiLogs.filter((l) => !l.success).length,
    avgResponseTime: Math.round(
      mockApiLogs.reduce((sum, l) => sum + l.responseTime, 0) / mockApiLogs.length
    ),
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">API Audit Logs</h1>
          <p className="text-muted-foreground text-sm sm:text-base">
            Monitor all API activity, authentication events, and system operations
          </p>
        </div>
        <Button variant="outline" className="gap-2 self-start sm:self-auto">
          <Download className="h-4 w-4" />
          Export Logs
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10">
                <Activity className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Total Requests</p>
                <p className="text-xl sm:text-2xl font-bold">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-emerald-500/10">
                <CheckCircle className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Successful</p>
                <p className="text-xl sm:text-2xl font-bold text-emerald-400">{stats.success}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-red-500/10">
                <XCircle className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Errors</p>
                <p className="text-xl sm:text-2xl font-bold text-red-400">{stats.errors}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <Clock className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg Response</p>
                <p className="text-xl sm:text-2xl font-bold">{stats.avgResponseTime}ms</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="bg-card border-border">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search endpoint, user, or IP..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 bg-background"
              />
            </div>
            <div className="flex gap-2 flex-wrap sm:flex-nowrap">
              <Select value={methodFilter} onValueChange={setMethodFilter}>
                <SelectTrigger className="w-full sm:w-[120px] bg-background">
                  <SelectValue placeholder="Method" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Methods</SelectItem>
                  <SelectItem value="GET">GET</SelectItem>
                  <SelectItem value="POST">POST</SelectItem>
                  <SelectItem value="PUT">PUT</SelectItem>
                  <SelectItem value="DELETE">DELETE</SelectItem>
                </SelectContent>
              </Select>
              <Select value={tagFilter} onValueChange={setTagFilter}>
                <SelectTrigger className="w-full sm:w-[160px] bg-background">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Authentication">Authentication</SelectItem>
                  <SelectItem value="File Management">File Management</SelectItem>
                  <SelectItem value="Document Processing">Document Processing</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-[120px] bg-background">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="success">Success</SelectItem>
                  <SelectItem value="error">Errors</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logs Table */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Server className="h-5 w-5 text-primary" />
            Request Logs
            <Badge variant="secondary" className="ml-2">
              {filteredLogs.length} entries
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="text-muted-foreground">Timestamp</TableHead>
                <TableHead className="text-muted-foreground">Method</TableHead>
                <TableHead className="text-muted-foreground">Endpoint</TableHead>
                <TableHead className="text-muted-foreground">Status</TableHead>
                <TableHead className="text-muted-foreground">User</TableHead>
                <TableHead className="text-muted-foreground">Response</TableHead>
                <TableHead className="text-muted-foreground text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLogs.map((log) => (
                <TableRow key={log.id} className="border-border hover:bg-muted/50">
                  <TableCell className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                    {formatTimestamp(log.timestamp)}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${getMethodColor(log.method)} font-mono text-xs`}>
                      {log.method}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {getEndpointIcon(log.endpoint)}
                      <span className="font-mono text-xs sm:text-sm truncate max-w-[200px]">
                        {log.endpoint}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`${getStatusColor(log.statusCode)} font-mono`}>
                      {log.statusCode}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-xs font-medium">
                        {log.username.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm truncate max-w-[100px]">{log.username}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <span className={`text-xs font-mono ${log.responseTime > 1000 ? 'text-amber-400' : 'text-muted-foreground'}`}>
                      {log.responseTime}ms
                    </span>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            {getTagIcon(log.tag)}
                            Request Details
                          </DialogTitle>
                        </DialogHeader>
                        <Tabs defaultValue="overview" className="mt-4">
                          <TabsList className="grid w-full grid-cols-3">
                            <TabsTrigger value="overview">Overview</TabsTrigger>
                            <TabsTrigger value="request">Request</TabsTrigger>
                            <TabsTrigger value="response">Response</TabsTrigger>
                          </TabsList>
                          <TabsContent value="overview" className="space-y-4 mt-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Timestamp</p>
                                <p className="font-mono text-sm">{new Date(log.timestamp).toLocaleString()}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Request ID</p>
                                <p className="font-mono text-sm">{log.id}</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Method & Endpoint</p>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className={getMethodColor(log.method)}>
                                    {log.method}
                                  </Badge>
                                  <span className="font-mono text-sm">{log.endpoint}</span>
                                </div>
                              </div>
                              <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Status</p>
                                <div className="flex items-center gap-2">
                                  <Badge variant="outline" className={getStatusColor(log.statusCode)}>
                                    {log.statusCode}
                                  </Badge>
                                  {log.success ? (
                                    <CheckCircle className="h-4 w-4 text-emerald-400" />
                                  ) : (
                                    <XCircle className="h-4 w-4 text-red-400" />
                                  )}
                                </div>
                              </div>
                              <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">User</p>
                                <p className="text-sm">{log.username} ({log.userId || 'N/A'})</p>
                              </div>
                              <div className="space-y-1">
                                <p className="text-xs text-muted-foreground">Response Time</p>
                                <p className="font-mono text-sm">{log.responseTime}ms</p>
                              </div>
                              <div className="space-y-1 col-span-2">
                                <p className="text-xs text-muted-foreground">IP Address</p>
                                <p className="font-mono text-sm">{log.ipAddress}</p>
                              </div>
                              <div className="space-y-1 col-span-2">
                                <p className="text-xs text-muted-foreground">User Agent</p>
                                <p className="font-mono text-xs text-muted-foreground break-all">{log.userAgent}</p>
                              </div>
                            </div>
                          </TabsContent>
                          <TabsContent value="request" className="mt-4">
                            <div className="bg-muted rounded-lg p-4">
                              <pre className="text-xs font-mono overflow-auto max-h-[300px]">
                                {log.requestBody ? JSON.stringify(log.requestBody, null, 2) : 'No request body'}
                              </pre>
                            </div>
                          </TabsContent>
                          <TabsContent value="response" className="mt-4">
                            <div className="bg-muted rounded-lg p-4">
                              <pre className="text-xs font-mono overflow-auto max-h-[300px]">
                                {JSON.stringify(log.responseBody, null, 2)}
                              </pre>
                            </div>
                          </TabsContent>
                        </Tabs>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}