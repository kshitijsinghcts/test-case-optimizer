// The atomic unit: A single test case
export interface TestCase {
    id: string;
    title: string;
    steps: string[];
    tags: string[];
    priority: 'P0' | 'P1' | 'P2';
}

// AI's grouping of similar tests
export interface TestCluster {
    id: string;
    reason: string; // Why the model grouped these
    tests: TestCase[];
    similarityScore: number; // 0 to 100
}

// AI's suggestion for the cluster
export interface Recommendation {
    clusterId: string;
    action: 'MERGE' | 'KEEP' | 'DELETE';
    canonicalTest?: TestCase; // New optimized test (if merging)
    rationale: string; // Markdown explaintation
}