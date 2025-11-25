let detectors = [];

function generateRandomDetector() {
    return {
        id: "DET-" + Math.random().toString(36).substring(2, 8),
        pattern: [
            Math.random(), // IP rarity
            Math.random(), // size factor
            Math.random(), // protocol code
            Math.random(), // port risk
            Math.random()  // rate score
        ],
        threshold: 0.75,     // detection sensitivity
        accuracy: 0.5        // evolves using GA
    };
}

// Initialize population of detectors
function initializeDetectors(count = 20) {
    detectors = [];
    for (let i = 0; i < count; i++) {
        detectors.push(generateRandomDetector());
    }
}

// Convert packet into AIS feature vector (5D)
function fingerprint(packet) {
    return [
        packet.ipRarity,                   // 0–1
        packet.size / 1500,                // normalize size
        protocolToNumber(packet.protocol), // map TCP/UDP/ICMP
        portRisk(packet.destPort),         // known risky ports
        packet.rateScore                   // 0–1 activity spike
    ];
}

function protocolToNumber(proto) {
    if (proto === "TCP") return 0.2;
    if (proto === "UDP") return 0.6;
    if (proto === "ICMP") return 1.0;
    return 0.5;
}

function portRisk(port) {
    const risky = [21, 22, 23, 25, 80, 443, 3306, 3389];
    return risky.includes(port) ? 1 : port > 10000 ? 0.7 : 0.2;
}

// Euclidean distance
function distance(a, b) {
    let sum = 0;
    for (let i = 0; i < a.length; i++) sum += Math.pow(a[i] - b[i], 2);
    return Math.sqrt(sum);
}

// Affinity = inverse distance (higher = threat)
function affinity(fp, pattern) {
    const dist = distance(fp, pattern);
    return 1 / (1 + dist);
}

// Mutation for GA
function mutate(det) {
    for (let i = 0; i < det.pattern.length; i++) {
        det.pattern[i] += (Math.random() * 0.2 - 0.1); // small change
        det.pattern[i] = Math.min(1, Math.max(0, det.pattern[i]));
    }
    det.threshold += Math.random() * 0.1 - 0.05;
    det.threshold = Math.min(1, Math.max(0.5, det.threshold));
}

// GA evolution when threat is detected
function evolve() {
    const best = detectors.sort((a, b) => b.accuracy - a.accuracy).slice(0, 5);

    const child = {
        id: "DET-" + Math.random().toString(36).substring(2, 8),
        pattern: best[Math.floor(Math.random() * best.length)].pattern.slice(),
        threshold: 0.7,
        accuracy: 0.5
    };
    mutate(child);
    detectors.push(child);
}

// Main evaluation function
function evaluatePacket(packet) {
    const fp = fingerprint(packet);

    let bestScore = 0;
    let bestDetector = null;

    // Match packet against all detectors
    detectors.forEach(det => {
        const score = affinity(fp, det.pattern);
        if (score > bestScore) {
            bestScore = score;
            bestDetector = det;
        }
    });

    const isAnomaly = bestScore >= bestDetector.threshold;

    // If anomaly → evolve antibody population
    if (isAnomaly) {
        bestDetector.accuracy += 0.05;
        evolve();
    }

    return {
        isAnomaly,
        score: bestScore.toFixed(3),
        usedDetector: bestDetector.id
    };
}

module.exports = {
    initializeDetectors,
    evaluatePacket
};

// Parameter	Why It's Important	How it indicates anomaly
// Source IP entropy	Random/rare IPs = suspicious	Very uncommon → anomaly
// Destination Port	Attacks target certain ports	Ports 21,22,23,3389 often attacked
// Packet size	Abnormal sizes = possible attack	Very large or very small = suspicious
// Protocol	Some attacks use specific protocols	e.g., UDP floods
// Packet rate	High frequency = DDoS	> threshold in short time
// Payload signature	Detect unusual patterns	Strange byte patterns = suspicious
// Failed connection attempts	Indicators of brute-force	Too many in short time
// Time-based patterns	Attacks happen in bursts	Sudden spikes = anomaly