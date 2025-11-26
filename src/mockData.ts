import type { TestCluster, Recommendation } from "./types";

export const MOCK_CLUSTERS: TestCluster[] = [
    {
        id: "c-101",
        reason: "Duplicate User Authentication Scenarios",
        similarityScore: 92,
        tests: [
            {
                id: "t-1",
                title: "User Login with Valid Creds",
                steps: ["Open App", "Enter User", "Enter Pass", "Click Login"],
                tags: ["auth", "smoke"],
                priority: "P0",
            },
            {
                id: "t-2",
                title: "Verify Customer Can Log In",
                steps: [
                    "Launch URL",
                    "Input Username",
                    "Input Password",
                    "Submit",
                ],
                tags: ["regression"],
                priority: "P1",
            },
            {
                id: "t-3",
                title: "Successful Sign In Flow",
                steps: ["Nav to /login", "Type credentials", "Press Enter"],
                tags: ["auth"],
                priority: "P1",
            },
        ],
    },
];

export const MOCK_RECOMMENDATION: Recommendation = {
    clusterId: "c-101",
    action: "MERGE",
    rationale:
        "**High Redundancy:** All 3 tests cover the happy-path login. \n\n**Suggestion:** Consolidate into one robust 'Master Login' test.",
    canonicalTest: {
        id: "new-opt-1",
        title: "Master User Login Flow (Optimized)",
        steps: [
            "Navigate to Login Page",
            "Enter Valid Credentials",
            "Click Submit",
            "Verify Dashboard Loads",
        ],
        tags: ["auth", "smoke", "optimized"],
        priority: "P0",
    },
};
