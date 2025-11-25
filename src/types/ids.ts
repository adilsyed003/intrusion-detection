export interface Alert {
  id: string;
  timestamp: string;
  sourceIp: string;
  destIp: string;
  attackType: string;
  confidence: number;
  severity: "critical" | "warning" | "normal";
  status: "active" | "investigating" | "resolved";
}

export interface Detector {
  id: string;
  type: string;
  affinityScore: number;
  generation: number;
  status: "active" | "training" | "idle";
  detections: number;
  falsePositives: number;
}

export interface NetworkMetrics {
  timestamp: number;
  packetsPerSec: number;
  anomalyCount: number;
  detectorHits: number;
}

export interface SystemStats {
  detectionRate: number;
  falsePositiveRate: number;
  totalPackets: number;
  avgLatency: number;
  activeDetectors: number;
  totalAlerts: number;
}
