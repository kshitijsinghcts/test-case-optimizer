import React from "react";
import SpotlightCard from "../ui/SpotlightCard/SpotlightCard";
import type { TestCluster, Recommendation } from "../../types";

interface Props {
    cluster: TestCluster;
    recommendation: Recommendation;
}

export const ClusterCard: React.FC<Props> = ({ cluster, recommendation }) => {
    return (
        <SpotlightCard spotlightColor="rgba(0, 229, 255, 0.2)" className="bg-slate-900">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-xl font-bold text-white flex items-center gap-3">
                        Cluster found: {cluster.reason}
                        <span className="text-xs bg-cyan-900 text-cyan-300 px-2 py-1 rounded-full border border-cyan-700">
                            {cluster.similarityScore}% Match
                        </span>
                    </h2>
                </div>
                <div className="flex gap-2">
                    <button className="bg-green-600 hover:bg-green-500 text-white px-4 py-2 rounded-lg font-medium transition">
                        Accept Merge
                    </button>
                    <button className="bg-slate-700 hover:bg-slate-600 text-slate-300 px-4 py-2 rounded-lg transition">
                        Ignore
                    </button>
                </div>
            </div>
            {/* The Diff View */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* LEFT: The Old Tests (Redundancy) */}
                <div className="space-y-4">
                    <h3 className="text-slate-400 text-sm uppercase tracking-wider font-semibold">
                        Original Inputs ({cluster.tests.length})
                    </h3>
                    {cluster.tests.map((test) => (
                        <div
                            key={test.id}
                            className="bg-slate-900/50 p-4 rounded-lg border border-red-900/30 group hover:border-red-500/50 transition"
                        >
                            <div className="flex justify-between mb-2">
                                <span className="font-mono text-xs text-red-400">
                                    {test.id}
                                </span>
                                <span className="text-xs text-slate-500">
                                    {test.priority}
                                </span>
                            </div>
                            <h4 className="font-medium text-slate-200 mb-2">
                                {test.title}
                            </h4>
                            <ul className="list-disc list-inside text-sm text-slate-400 pl-2">
                                {test.steps.slice(0, 2).map((step, i) => (
                                    <li key={i}>{step}</li>
                                ))}
                                {test.steps.length > 2 && (
                                    <li className="list-none italic opacity-50">
                                        ...more steps
                                    </li>
                                )}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* RIGHT: The AI Proposal (Optimized) */}
                <div>
                    <h3 className="text-cyan-400 text-sm uppercase tracking-wider font-semibold mb-4">
                        AI Recommendation
                    </h3>
                    <div className="bg-slate-900 p-6 rounded-lg border border-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.1)] relative overflow-hidden">
                        {/* Suggestion Badge */}
                        <div className="absolute top-0 right-0 bg-cyan-600 text-white text-xs px-2 py-1 rounded-bl-lg">
                            {recommendation.action} PROPOSAL
                        </div>

                        {recommendation.canonicalTest && (
                            <>
                                <h4 className="text-lg font-bold text-white mb-4">
                                    {recommendation.canonicalTest.title}
                                </h4>

                                <div className="mb-4">
                                    <span className="text-xs text-slate-400 uppercase">
                                        Rationale:
                                    </span>
                                    <p className="text-slate-300 text-sm mt-1 whitespace-pre-wrap">
                                        {recommendation.rationale}
                                    </p>
                                </div>

                                <div className="bg-black/30 p-4 rounded border border-slate-700">
                                    <span className="text-xs text-slate-500 block mb-2">
                                        Optimized Steps:
                                    </span>
                                    <ol className="list-decimal list-inside text-slate-300 space-y-1">
                                        {recommendation.canonicalTest.steps.map(
                                            (step, i) => (
                                                <li key={i}>{step}</li>
                                            )
                                        )}
                                    </ol>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </SpotlightCard>
    );
};
