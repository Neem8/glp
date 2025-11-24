import React, { useState, useEffect, useCallback } from "react";
import { supabase } from "../supabaseClient";

function InjectionManager() {
  const [injections, setInjections] = useState([]);
  const [newInjection, setNewInjection] = useState({
    name: "",
    description: "",
    admin_only: false,
  });
  const [loading, setLoading] = useState(false);

  // Fetch the current list of injections
  const fetchInjections = useCallback(async () => {
    setLoading(true);

    // FIX: Use the asterisk '*' to select all columns for simplicity,
    // OR use a clean comma-separated string if you only need certain fields.
    const { data, error } = await supabase
      .from("injections")
      .select("*") // <-- Use '*' or 'id,name,description'
      .order("name");

    if (error) {
      // Log the error for better debugging, but this should fix the 400 status.
      console.error("Error fetching injections list:", error.message);
    } else {
      setInjections(data || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchInjections();
  }, [fetchInjections]);

  const handleAddInjection = async (e) => {
    e.preventDefault();
    setLoading(true);

    // This line uses the state, which now correctly includes admin_only: false
    const { error } = await supabase.from("injections").insert([newInjection]);

    if (error) {
      alert("Error adding injection: " + error.message);
    } else {
      setNewInjection({ name: "", description: "" });
      fetchInjections(); // Refresh the list
    }
    setLoading(false);
  };

  const handleDeleteInjection = async (id) => {
    if (!window.confirm("Are you sure you want to delete this injection?"))
      return;
    setLoading(true);

    // This delete operation is allowed because your Admin UUID policy grants ALL access
    const { error } = await supabase.from("injections").delete().eq("id", id);

    if (error) {
      alert("Error deleting injection: " + error.message);
    } else {
      fetchInjections(); // Refresh the list
    }
  };

  return (
    <section>
      <h3>1. Manage Trackable Injections</h3>
      <form onSubmit={handleAddInjection}>
        <input
          type="text"
          placeholder="Injection Name"
          required
          value={newInjection.name}
          onChange={(e) =>
            setNewInjection({ ...newInjection, name: e.target.value })
          }
        />
        <textarea
          placeholder="Description (Optional)"
          value={newInjection.description}
          onChange={(e) =>
            setNewInjection({ ...newInjection, description: e.target.value })
          }
        />
        <button type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add New Injection"}
        </button>
      </form>

      <h4>Current List:</h4>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {injections.map((inj) => (
            <li key={inj.id}>
              {inj.name} ({inj.description})
              <button
                onClick={() => handleDeleteInjection(inj.id)}
                disabled={loading}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default InjectionManager;
