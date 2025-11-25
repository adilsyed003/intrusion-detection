import { FileText, Download, Calendar } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Report {
  id: string;
  title: string;
  type: "daily" | "weekly" | "monthly";
  date: string;
  size: string;
  status: "ready" | "generating";
}

const mockReports: Report[] = [
  {
    id: "RPT-2024-001",
    title: "Weekly Security Report",
    type: "weekly",
    date: "2024-01-15",
    size: "2.4 MB",
    status: "ready",
  },
  {
    id: "RPT-2024-002",
    title: "Daily Intrusion Summary",
    type: "daily",
    date: "2024-01-14",
    size: "856 KB",
    status: "ready",
  },
  {
    id: "RPT-2024-003",
    title: "Monthly Performance Analysis",
    type: "monthly",
    date: "2024-01-01",
    size: "5.1 MB",
    status: "ready",
  },
  {
    id: "RPT-2024-004",
    title: "Daily Intrusion Summary",
    type: "daily",
    date: "2024-01-13",
    size: "792 KB",
    status: "ready",
  },
  {
    id: "RPT-2024-005",
    title: "Detector Performance Report",
    type: "weekly",
    date: "2024-01-08",
    size: "1.8 MB",
    status: "generating",
  },
];

export default function Reports() {
  const handleDownload = (reportId: string) => {
    toast.success(`Downloading report ${reportId}`);
  };

  const handleGenerate = () => {
    toast.success("Generating new report...");
  };

  const getTypeBadge = (type: Report["type"]) => {
    const variants = {
      daily: "secondary",
      weekly: "default",
      monthly: "outline",
    };
    return <Badge variant={variants[type] as any}>{type.toUpperCase()}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Reports & Logs</h1>
          <p className="text-muted-foreground">Download system reports and analysis summaries</p>
        </div>
        <Button onClick={handleGenerate} className="bg-gradient-primary">
          <FileText className="mr-2 h-4 w-4" />
          Generate New Report
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-card border-border">
          <p className="text-sm text-muted-foreground mb-1">Total Reports</p>
          <p className="text-3xl font-bold font-mono">{mockReports.length}</p>
        </Card>
        <Card className="p-6 bg-gradient-card border-border">
          <p className="text-sm text-muted-foreground mb-1">This Week</p>
          <p className="text-3xl font-bold font-mono">
            {mockReports.filter((r) => r.type === "weekly" || r.type === "daily").length}
          </p>
        </Card>
        <Card className="p-6 bg-gradient-card border-border">
          <p className="text-sm text-muted-foreground mb-1">Storage Used</p>
          <p className="text-3xl font-bold font-mono">10.9 MB</p>
        </Card>
      </div>

      <Card className="p-6 bg-gradient-card border-border">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Available Reports
        </h3>

        <div className="space-y-3">
          {mockReports.map((report) => (
            <div
              key={report.id}
              className="p-4 bg-background/50 rounded-lg border border-border hover:border-primary/50 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{report.title}</h4>
                      {getTypeBadge(report.type)}
                      {report.status === "generating" && (
                        <Badge variant="outline" className="animate-pulse">
                          Generating...
                        </Badge>
                      )}
                    </div>
                    <div className="flex gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(report.date).toLocaleDateString()}
                      </span>
                      <span className="font-mono">{report.id}</span>
                      <span>{report.size}</span>
                    </div>
                  </div>
                </div>
                <Button
                  onClick={() => handleDownload(report.id)}
                  disabled={report.status === "generating"}
                  variant="outline"
                  className="gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card className="p-6 bg-gradient-card border-border">
        <h3 className="text-lg font-semibold mb-4">Report Schedule</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-background/30 rounded-lg border border-border">
            <h4 className="font-semibold mb-2">Daily Reports</h4>
            <p className="text-sm text-muted-foreground">Generated at 00:00 UTC</p>
            <p className="text-xs text-muted-foreground mt-1">Intrusion summaries</p>
          </div>
          <div className="p-4 bg-background/30 rounded-lg border border-border">
            <h4 className="font-semibold mb-2">Weekly Reports</h4>
            <p className="text-sm text-muted-foreground">Generated every Monday</p>
            <p className="text-xs text-muted-foreground mt-1">Performance analysis</p>
          </div>
          <div className="p-4 bg-background/30 rounded-lg border border-border">
            <h4 className="font-semibold mb-2">Monthly Reports</h4>
            <p className="text-sm text-muted-foreground">Generated on 1st of month</p>
            <p className="text-xs text-muted-foreground mt-1">Comprehensive overview</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
