import { MOCK_CLUSTERS, MOCK_RECOMMENDATION } from "../mockData";
import { ClusterCard } from "../components/reviews/ClusterCard";

const Dashboard = () => {
    return (
        <div className="p-8 max-w-7xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">
                    Optimization Run #24
                </h1>
                <p className="text-slate-400">
                    Analysis complete. 12 clusters found.
                </p>
            </div>

            {/* Render the Mock Data */}
            {MOCK_CLUSTERS.map((cluster) => (
                <ClusterCard
                    key={cluster.id}
                    cluster={cluster}
                    recommendation={MOCK_RECOMMENDATION} // Using same mock rec for demo
                />
            ))}
        </div>
    );
};

export default Dashboard;
