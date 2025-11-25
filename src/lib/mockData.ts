import { Alert, Detector, NetworkMetrics, SystemStats } from "@/types/ids";

const attackTypes = [
  "SQL Injection",
  "XSS Attack",
  "DDoS",
  "Port Scan",
  "Brute Force",
  "Man-in-the-Middle",
  "Malware",
  "Zero-Day Exploit",
];

const detectorTypes = [
  "Negative Selection",
  "Clonal Selection",
  "Danger Theory",
  "Dendritic Cell",
  "Immune Network",
];

export const generateMockAlert = (): Alert => {
  const severity: Alert["severity"] = 
    Math.random() > 0.7 ? "critical" : Math.random() > 0.4 ? "warning" : "normal";
  
  return {
    id: `ALT-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    timestamp: new Date().toISOString(),
    sourceIp: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    destIp: `192.168.1.${Math.floor(Math.random() * 255)}`,
    attackType: attackTypes[Math.floor(Math.random() * attackTypes.length)],
    confidence: Math.floor(Math.random() * 30) + 70,
    severity,
    status: "active",
  };
};

export const generateMockDetectors = (count: number): Detector[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `DET-${1000 + i}`,
    type: detectorTypes[Math.floor(Math.random() * detectorTypes.length)],
    affinityScore: Math.random() * 0.5 + 0.5,
    generation: Math.floor(Math.random() * 100) + 1,
    status: Math.random() > 0.8 ? "training" : Math.random() > 0.1 ? "active" : "idle",
    detections: Math.floor(Math.random() * 1000),
    falsePositives: Math.floor(Math.random() * 50),
  }));
};

export const generateNetworkMetrics = (): NetworkMetrics => ({
  timestamp: Date.now(),
  packetsPerSec: Math.floor(Math.random() * 5000) + 1000,
  anomalyCount: Math.floor(Math.random() * 20),
  detectorHits: Math.floor(Math.random() * 50) + 10,
});

export const generateSystemStats = (): SystemStats => ({
  detectionRate: Math.random() * 5 + 95,
  falsePositiveRate: Math.random() * 2 + 0.5,
  totalPackets: Math.floor(Math.random() * 1000000) + 5000000,
  avgLatency: Math.random() * 10 + 5,
  activeDetectors: 24,
  totalAlerts: Math.floor(Math.random() * 100) + 150,
});
