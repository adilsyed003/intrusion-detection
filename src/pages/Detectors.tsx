import { useEffect, useState } from "react";
import { Database, Play, Pause, Trash2, Copy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Detector } from "@/types/ids";
import { generateMockDetectors } from "@/lib/mockData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";

export default function Detectors() {
  const [detectors, setDetectors] = useState<Detector[]>([]);

  useEffect(() => {
    setDetectors(generateMockDetectors(12));
  }, []);

  const getStatusColor = (status: Detector["status"]) => {
    switch (status) {
      case "active":
        return "default";
      case "training":
        return "secondary";
      case "idle":
        return "outline";
    }
  };

  const handleAction = (action: string, detectorId: string) => {
    toast.success(`${action} detector ${detectorId}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Immune Detectors</h1>
          <p className="text-muted-foreground">Manage and monitor AIS detector agents</p>
        </div>
        <Button className="bg-gradient-primary">
          <Database className="mr-2 h-4 w-4" />
          Deploy New Detector
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-success border-success/30">
          <p className="text-sm text-success-foreground/80 mb-1">Active Detectors</p>
          <p className="text-3xl font-bold font-mono text-success-foreground">
            {detectors.filter((d) => d.status === "active").length}
          </p>
        </Card>
        <Card className="p-6 bg-gradient-warning border-warning/30">
          <p className="text-sm text-warning-foreground/80 mb-1">Training</p>
          <p className="text-3xl font-bold font-mono text-warning-foreground">
            {detectors.filter((d) => d.status === "training").length}
          </p>
        </Card>
        <Card className="p-6 bg-gradient-card border-border">
          <p className="text-sm text-muted-foreground mb-1">Total Detections</p>
          <p className="text-3xl font-bold font-mono">
            {detectors.reduce((sum, d) => sum + d.detections, 0).toLocaleString()}
          </p>
        </Card>
      </div>

      <Card className="p-6 bg-gradient-card border-border">
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-background/50 hover:bg-background/50">
                <TableHead>Detector ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Affinity Score</TableHead>
                <TableHead>Generation</TableHead>
                <TableHead>Detections</TableHead>
                <TableHead>False Positives</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {detectors.map((detector) => (
                <TableRow key={detector.id} className="hover:bg-background/30">
                  <TableCell className="font-mono font-semibold">{detector.id}</TableCell>
                  <TableCell>{detector.type}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-2 bg-background rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${detector.affinityScore * 100}%` }}
                        />
                      </div>
                      <span className="font-mono text-sm">{detector.affinityScore.toFixed(2)}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono">{detector.generation}</TableCell>
                  <TableCell className="font-mono font-semibold text-primary">
                    {detector.detections.toLocaleString()}
                  </TableCell>
                  <TableCell className="font-mono text-destructive">
                    {detector.falsePositives}
                  </TableCell>
                  <TableCell>
                    <Badge variant={getStatusColor(detector.status)}>
                      {detector.status.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleAction("Paused", detector.id)}
                      >
                        <Pause className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleAction("Cloned", detector.id)}
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleAction("Removed", detector.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            <span>Total: {detectors.length} detectors</span>
          </div>
          <div className="flex items-center gap-2">
            <span>Auto-refresh enabled</span>
            <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
          </div>
        </div>
      </Card>
    </div>
  );
}
