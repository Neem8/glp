import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient"; // Assuming this path
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

// Register Chart.js components ONCE outside the main component
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [loading, setLoading] = useState(true);
  const [userLogs, setUserLogs] = useState([]);
  const [sideEffects, setSideEffects] = useState([]);
  const [latestShot, setLatestShot] = useState(null);

  // 1. Helper Function: Calculates days since the last shot (Moved inside)
  const getDaysSinceLastShot = (shot) => {
    if (!shot) return "N/A";
    const lastDate = new Date(shot.log_date);
    const today = new Date();
    const diffTime = Math.abs(today - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  // 2. Helper Function: Processes side effect data for the Bar chart (Moved inside)
  const getSideEffectChartData = (effects) => {
    const counts = {};
    effects.forEach((effect) => {
      counts[effect.symptom] = (counts[effect.symptom] || 0) + 1;
    });

    const labels = Object.keys(counts);
    const data = Object.values(counts);

    return {
      labels: labels,
      datasets: [
        {
          label: "Frequency of Symptoms",
          data: data,
          backgroundColor: "rgba(255, 99, 132, 0.5)",
        },
      ],
    };
  };

  const fetchDashboardData = async () => {
    setLoading(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      setLoading(false);
      return; // Handled by ProtectedRoute
    }

    const userId = user.id;

    // 1. Fetch Injection Logs
    const { data: logsData, error: logsError } = await supabase
      .from("user_logs")
      .select("*, injections(name)")
      .eq("user_id", userId)
      .order("log_date", { ascending: false });

    if (logsError) {
      console.error("Error fetching logs:", logsError);
    } else {
      setUserLogs(logsData || []);
      setLatestShot(logsData && logsData.length > 0 ? logsData[0] : null);
    }

    // 2. Fetch Side Effects
    const { data: effectsData, error: effectsError } = await supabase
      .from("side_effects")
      .select("*")
      .eq("user_id", userId)
      .order("effect_date", { ascending: false });

    if (effectsError) {
      console.error("Error fetching side effects:", effectsError);
    } else {
      setSideEffects(effectsData || []);
    }

    setLoading(false);
  };

  // useEffect hook to fetch data when the component loads
  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return <div className="loading-spinner">Loading your tracking data...</div>;
  }

  return (
    <div className="dashboard-container">
      <h1>Welcome Back, GLP Tracker!</h1>
      
      {/* Summary Cards Section (Cleaned up) */}
      <section className="summary-cards">
        <div className="card">
          <h4>Total Shots Logged</h4>
          <p>{userLogs.length}</p>
        </div>
        <div className="card">
          <h4>Days Since Last Shot</h4>
          {/* Now referencing the function defined above */}
          <p>{getDaysSinceLastShot(latestShot)} days</p> 
        </div>
        <div className="card">
          <h4>Most Recent Dose</h4>
          <p>
            {latestShot
              ? `${latestShot.dosage}mg of ${latestShot.injections.name}`
              : "None logged yet"}
          </p>
        </div>
      </section>

      {/* Data Visualization Section */}
      <section className="data-visualizations">
        <h2>Your Progress at a Glance</h2>
        
        {/* Charts (Task 5.3) moved inside the return statement */}
        {sideEffects.length > 0 && (
          <div style={{ width: "100%", maxWidth: "600px", margin: "20px auto" }}>
            <h3>Symptom Frequency</h3>
            {/* Now referencing the function defined above */}
            <Bar data={getSideEffectChartData(sideEffects)} /> 
            
          </div>
        )}
      </section>

      <button
        onClick={() => (window.location.href = "/log")}
        className="cta-button"
      >
        Log New Shot / Symptom
      </button>
    </div>
  );
}

export default Dashboard;