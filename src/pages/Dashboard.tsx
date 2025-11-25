import { useEffect, useState } from "react";
import {
  Shield,
  Activity,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Database,
} from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Card } from "@/components/ui/card";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  generateNetworkMetrics,
  generateSystemStats,
  generateMockAlert,
} from "@/lib/mockData";
import { NetworkMetrics, SystemStats, Alert } from "@/types/ids";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const [stats, setStats] = useState<SystemStats>(generateSystemStats());
  const [metrics, setMetrics] = useState<NetworkMetrics[]>([]);
  const [recentAlerts, setRecentAlerts] = useState<Alert[]>([]);

  useEffect(() => {
    // Initialize with some data
    setMetrics(Array.from({ length: 20 }, generateNetworkMetrics));
    setRecentAlerts(Array.from({ length: 5 }, generateMockAlert));

    // Update metrics every 2 seconds
    const metricsInterval = setInterval(() => {
      setMetrics((prev) => [...prev.slice(-19), generateNetworkMetrics()]);
    }, 2000);

    // Update stats every 5 seconds
    const statsInterval = setInterval(() => {
      setStats(generateSystemStats());
    }, 5000);

    // Add new alert occasionally
    const alertInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        setRecentAlerts((prev) => [generateMockAlert(), ...prev.slice(0, 4)]);
      }
    }, 8000);

    return () => {
      clearInterval(metricsInterval);
      clearInterval(statsInterval);
      clearInterval(alertInterval);
    };
  }, []);

  const getSeverityBadge = (severity: Alert["severity"]) => {
    const variants: Record<
      Alert["severity"],
      "destructive" | "default" | "secondary"
    > = {
      critical: "destructive",
      warning: "default",
      normal: "secondary",
    };
    return <Badge variant={variants[severity]}>{severity.toUpperCase()}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">AIS-IDS Dashboard</h1>
        <p className="text-muted-foreground">
          Real-time monitoring of distributed immune system detectors
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Detection Rate"
          value={`${stats.detectionRate.toFixed(2)}%`}
          subtitle="Last 24 hours"
          icon={CheckCircle2}
          variant="success"
        />
        <StatCard
          title="False Positive Rate"
          value={`${stats.falsePositiveRate.toFixed(2)}%`}
          subtitle="Within acceptable range"
          icon={AlertTriangle}
          variant="warning"
        />
        <StatCard
          title="Total Packets Processed"
          value={stats.totalPackets.toLocaleString()}
          subtitle="Since last restart"
          icon={Activity}
          variant="default"
        />
        <StatCard
          title="Average Latency"
          value={`${stats.avgLatency.toFixed(1)}ms`}
          subtitle="Processing time"
          icon={Clock}
          variant="default"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-card border-border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Network Traffic
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={metrics}>
              <defs>
                <linearGradient id="colorPackets" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="hsl(189 94% 55%)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="hsl(189 94% 55%)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 20%)" />
              <XAxis dataKey="timestamp" hide />
              <YAxis stroke="hsl(215 20% 65%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(220 24% 12%)",
                  border: "1px solid hsl(220 20% 20%)",
                  borderRadius: "8px",
                }}
              />
              <Area
                type="monotone"
                dataKey="packetsPerSec"
                stroke="hsl(189 94% 55%)"
                fillOpacity={1}
                fill="url(#colorPackets)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 bg-gradient-card border-border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Shield className="h-5 w-5 text-primary" />
            Detector Activity
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={metrics}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 20% 20%)" />
              <XAxis dataKey="timestamp" hide />
              <YAxis stroke="hsl(215 20% 65%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(220 24% 12%)",
                  border: "1px solid hsl(220 20% 20%)",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="detectorHits"
                stroke="hsl(189 94% 55%)"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
              <Line
                type="monotone"
                dataKey="anomalyCount"
                stroke="hsl(0 84% 60%)"
                strokeWidth={2}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Alerts */}
      <Card className="p-6 bg-gradient-card border-border">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-primary" />
          Recent Alerts
        </h3>
        <div className="space-y-3">
          {recentAlerts.map((alert) => (
            <div
              key={alert.id}
              className="p-4 bg-background/50 rounded-lg border border-border hover:border-primary/50 transition-all"
            >
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    {getSeverityBadge(alert.severity)}
                    <span className="font-mono text-sm text-muted-foreground">
                      {alert.id}
                    </span>
                  </div>
                  <p className="font-semibold">{alert.attackType}</p>
                  <div className="flex gap-4 text-sm text-muted-foreground font-mono">
                    <span>{alert.sourceIp}</span>
                    <span>→</span>
                    <span>{alert.destIp}</span>
                  </div>
                </div>
                <div className="text-right space-y-1">
                  <div className="text-sm text-muted-foreground">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                  <div className="text-lg font-bold text-primary font-mono">
                    {alert.confidence}%
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-card border-border">
          <div className="flex items-center gap-3 mb-3">
            <Database className="h-5 w-5 text-primary" />
            <h4 className="font-semibold">Active Detectors</h4>
          </div>
          <p className="text-3xl font-bold font-mono">
            {stats.activeDetectors}
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Monitoring network traffic
          </p>
        </Card>

        <Card className="p-6 bg-gradient-card border-border">
          <div className="flex items-center gap-3 mb-3">
            <Shield className="h-5 w-5 text-primary" />
            <h4 className="font-semibold">Total Alerts</h4>
          </div>
          <p className="text-3xl font-bold font-mono">{stats.totalAlerts}</p>
          <p className="text-sm text-muted-foreground mt-1">This session</p>
        </Card>

        <Card className="p-6 bg-gradient-card border-border">
          <div className="flex items-center gap-3 mb-3">
            <Activity className="h-5 w-5 text-primary" />
            <h4 className="font-semibold">System Health</h4>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-3 h-3 bg-success rounded-full animate-pulse"></div>
            <p className="text-lg font-semibold">Optimal</p>
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            All systems operational
          </p>
        </Card>
      </div>
    </div>
  );
}
