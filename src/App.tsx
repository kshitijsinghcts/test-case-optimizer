import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Placeholder Components (will fill these later)
const Upload = () => <div className="p-10"><h1>Upload Suite</h1></div>;
const Dashboard = () => <div className="p-10"><h1>Analysis Dashboard</h1></div>

function App() {
  return(
    <Router>
      <div className="min-h-screen font-sans">
        {/* Simple Navbar */}
        <nav className="border-b border-slate-700 p-4 flex gap-4">
          <Link to="/" className="text-cyan-400 font-bold">AI Optimizer</Link>
          <Link to="/upload" className="hover:text-cyan-300">Upload</Link>
          <Link to="/dashboard" className="hover:text-cyan-300">Dashboard</Link>
        </nav>

        {/* Route Definitions */}
        <Routes>
          <Route path="/" element={<Upload/>} />
          <Route path="/upload" element={<Upload/>} />
          <Route path="/dashboard" element={<Dashboard/>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;