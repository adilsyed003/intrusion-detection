import { useEffect, useState } from "react";
import { Activity, TrendingUp, AlertCircle } from "lucide-react";
import { Card } from "@/components/ui/card";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { NetworkMetrics } from "@/types/ids";
import { generateNetworkMetrics } from "@/lib/mockData";

export default function Network() {
  const [metrics, setMetrics] = useState<NetworkMetrics[]>([]);
  const [extendedMetrics, setExtendedMetrics] = useState<NetworkMetrics[]>([]);

  useEffect(() => {
    // Initialize with historical data
    setMetrics(Array.from({ length: 30 }, generateNetworkMetrics));
    setExtendedMetrics(Array.from({ length: 20 }, generateNetworkMetrics));

    // Update every 2 seconds
    const interval = setInterval(() => {
      setMetrics((prev) => [...prev.slice(-29), generateNetworkMetrics()]);
      setExtendedMetrics((prev) => [...prev.slice(-19), generateNetworkMetrics()]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const currentMetric = metrics[metrics.length - 1];
  const avgPackets = metrics.reduce((sum, m) => sum + m.packetsPerSec, 0) / metrics.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Network Activity</h1>
        <p className="text-muted-foreground">Real-time network traffic and anomaly monitoring</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 bg-gradient-card border-border">
          <div className="flex items-center gap-3 mb-3">
            <Activity className="h-5 w-5 text-primary" />
            <h4 className="font-semibold">Current Traffic</h4>
          </div>
          <p className="text-3xl font-bold font-mono">
            {currentMetric?.packetsPerSec.toLocaleString() || 0}
          </p>
          <p className="text-sm text-muted-foreground mt-1">packets/sec</p>
        </Card>

        <Card className="p-6 bg-gradient-card border-border">
          <div className="flex items-center gap-3 mb-3">
            <TrendingUp className="h-5 w-5 text-primary" />
            <h4 className="font-semibold">Average Traffic</h4>
          </div>
          <p className="text-3xl font-bold font-mono">{Math.floor(avgPackets).toLocaleString()}</p>
          <p className="text-sm text-muted-foreground mt-1">packets/sec (30s avg)</p>
        </Card>

        <Card className="p-6 bg-gradient-warning border-warning/30">
          <div className="flex items-center gap-3 mb-3">
            <AlertCircle className="h-5 w-5 text-warning-foreground" />
            <h4 className="font-semibold text-warning-foreground">Active Anomalies</h4>
          </div>
          <p className="text-3xl font-bold font-mono text-warning-foreground">
            {currentMetric?.anomalyCount || 0}
          </p>
          <p className="text-sm text-warning-foreground/80 mt-1">Detected this minute</p>
        </Card>
      </div>

      <Card className="p-6 bg-gradient-card border-border">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Activity className="h-5 w-5 text-primary" />
          Real-time Traffic Analysis
        </h3>
        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={metrics}>
            <defs>
              <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(189 94% 55%)" stopOpacity={0.8} />
                <stop offset="95%" stopColor="hsl(189 94% 55%)" stopOpacity={0} />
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
            <Legend />
            <Line
              type="monotone"
              dataKey="packetsPerSec"
              stroke="hsl(189 94% 55%)"
              strokeWidth={2}
              dot={false}
              name="Packets/sec"
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 bg-gradient-card border-border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <AlertCircle className="h-5 w-5 text-primary" />
            Anomaly Detection
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={extendedMetrics}>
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
              <Bar dataKey="anomalyCount" fill="hsl(0 84% 60%)" radius={[4, 4, 0, 0]} name="Anomalies" isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-6 bg-gradient-card border-border">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Activity className="h-5 w-5 text-primary" />
            Detector Hits
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={extendedMetrics}>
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
              <Bar dataKey="detectorHits" fill="hsl(189 94% 55%)" radius={[4, 4, 0, 0]} name="Detector Hits" isAnimationActive={false} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      <Card className="p-6 bg-gradient-card border-border">
        <h3 className="text-lg font-semibold mb-4">Network Topology Overview</h3>
        <div className="h-64 flex items-center justify-center bg-background/30 rounded-lg border border-dashed border-border">
          <p className="text-muted-foreground">Network topology visualization</p>
        </div>
      </Card>
    </div>
  );
}
