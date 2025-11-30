import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload as UploadIcon, File, X, CheckCircle2, Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function Upload() {
  const [files, setFiles] = useState<Array<{ name: string; size: number; status: string; progress: number }>>([]);
  const { toast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    const newFiles = selectedFiles.map(file => ({
      name: file.name,
      size: file.size,
      status: "uploading",
      progress: 0,
    }));
    
    setFiles(prev => [...prev, ...newFiles]);

    // Simulate upload progress
    newFiles.forEach((_, index) => {
      const interval = setInterval(() => {
        setFiles(prev => {
          const updated = [...prev];
          const fileIndex = prev.length - newFiles.length + index;
          if (updated[fileIndex].progress < 100) {
            updated[fileIndex].progress += 10;
          } else {
            updated[fileIndex].status = "completed";
            clearInterval(interval);
          }
          return updated;
        });
      }, 200);
    });

    toast({
      title: "Upload Started",
      description: `Processing ${selectedFiles.length} document(s)`,
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Upload Documents</h1>
        <p className="text-muted-foreground mt-1 text-sm md:text-base">
          Upload lease agreements for AI-powered extraction and analysis
        </p>
      </div>

      <div className="grid gap-4 md:gap-6 lg:grid-cols-3">
        {/* Upload Area */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base md:text-lg">Document Upload</CardTitle>
            <CardDescription className="text-xs md:text-sm">
              Supported formats: PDF, DOCX, DOC, images (JPG, PNG). Max 20MB per file.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <label
                htmlFor="file-upload"
                className="group relative flex min-h-[250px] md:min-h-[300px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border transition-all hover:border-accent hover:bg-accent/5"
              >
                <input
                  id="file-upload"
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={handleFileSelect}
                  className="sr-only"
                />
                <div className="flex flex-col items-center gap-3 md:gap-4 text-center px-4">
                  <div className="rounded-full bg-accent/10 p-3 md:p-4 group-hover:bg-accent/20 transition-colors">
                    <UploadIcon className="h-8 w-8 md:h-10 md:w-10 text-accent" />
                  </div>
                  <div>
                    <p className="text-base md:text-lg font-semibold">Drop files here or click to browse</p>
                    <p className="text-xs md:text-sm text-muted-foreground mt-1">
                      Upload single or multiple lease documents
                    </p>
                  </div>
                  <Button type="button" variant="outline" size="sm">
                    Select Files
                  </Button>
                </div>
              </label>

              {files.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">Uploaded Files ({files.length})</h3>
                    {files.every(f => f.status === "completed") && (
                      <Badge variant="default" className="gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        All Complete
                      </Badge>
                    )}
                  </div>
                  <div className="space-y-2">
                    {files.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 rounded-lg border bg-card p-3"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                          <File className="h-5 w-5 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-medium truncate">{file.name}</p>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-muted-foreground whitespace-nowrap">
                                {formatFileSize(file.size)}
                              </span>
                              {file.status === "completed" ? (
                                <CheckCircle2 className="h-4 w-4 text-success" />
                              ) : (
                                <Loader2 className="h-4 w-4 animate-spin text-accent" />
                              )}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={() => removeFile(index)}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                          {file.status === "uploading" && (
                            <Progress value={file.progress} className="h-1.5" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Processing Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">AI Processing Steps</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { step: "OCR & Text Extraction", desc: "Convert documents to text" },
                  { step: "Layout Analysis", desc: "Identify tables and clauses" },
                  { step: "Data Extraction", desc: "Extract key lease terms" },
                  { step: "Validation", desc: "Confidence scoring" },
                  { step: "Review Queue", desc: "Human validation if needed" },
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20 text-xs font-bold text-accent">
                      {index + 1}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.step}</p>
                      <p className="text-xs text-muted-foreground">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-accent text-white border-none">
            <CardHeader>
              <CardTitle className="text-base text-white">Batch Processing</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-white/90">
                Upload multiple documents at once. Our AI agents will process them in parallel for faster results.
              </p>
              <Button variant="secondary" size="sm" className="mt-4">
                Learn More
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
