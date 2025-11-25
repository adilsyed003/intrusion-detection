import { useEffect, useState } from "react";
import { Shield, Search, Filter } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Alert } from "@/types/ids";
import { generateMockAlert } from "@/lib/mockData";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function Alerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Initialize with alerts
    setAlerts(Array.from({ length: 15 }, generateMockAlert));

    // Add new alerts periodically
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        setAlerts((prev) => [generateMockAlert(), ...prev]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getSeverityColor = (severity: Alert["severity"]) => {
    switch (severity) {
      case "critical":
        return "destructive";
      case "warning":
        return "default";
      case "normal":
        return "secondary";
    }
  };

  const filteredAlerts = alerts.filter(
    (alert) =>
      alert.sourceIp.includes(searchTerm) ||
      alert.destIp.includes(searchTerm) ||
      alert.attackType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Intrusion Alerts</h1>
        <p className="text-muted-foreground">Real-time intrusion detection alerts from AIS agents</p>
      </div>

      <Card className="p-6 bg-gradient-card border-border">
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by IP, attack type, or alert ID..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
        </div>

        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-background/50 hover:bg-background/50">
                <TableHead>Alert ID</TableHead>
                <TableHead>Timestamp</TableHead>
                <TableHead>Source IP</TableHead>
                <TableHead>Destination IP</TableHead>
                <TableHead>Attack Type</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAlerts.map((alert) => (
                <TableRow key={alert.id} className="hover:bg-background/30">
                  <TableCell className="font-mono text-xs">{alert.id}</TableCell>
                  <TableCell className="text-sm">
                    {new Date(alert.timestamp).toLocaleString()}
                  </TableCell>
                  <TableCell className="font-mono text-sm">{alert.sourceIp}</TableCell>
                  <TableCell className="font-mono text-sm">{alert.destIp}</TableCell>
                  <TableCell className="font-medium">{alert.attackType}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-background rounded-full overflow-hidden">
                        <div
                          className="h-full bg-primary transition-all"
                          style={{ width: `${alert.confidence}%` }}
                        />
                      </div>
                      <span className="font-mono text-sm font-bold">{alert.confidence}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={getSeverityColor(alert.severity)}>
                      {alert.severity.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{alert.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 text-sm text-muted-foreground flex items-center gap-2">
          <Shield className="h-4 w-4" />
          <span>Showing {filteredAlerts.length} alerts</span>
          <span className="ml-auto">Live updates enabled</span>
          <div className="w-2 h-2 bg-success rounded-full animate-pulse" />
        </div>
      </Card>
    </div>
  );
}
