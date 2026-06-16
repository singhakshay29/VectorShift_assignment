// submit.js

import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nodes,
          edges,
        }),
      });

      const data = await response.json();

      alert(`Pipeline Analysis
            Nodes: ${data.num_nodes}
            Edges: ${data.num_edges}
            Is DAG: ${data.is_dag ? "Yes" : "No"}
      `);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze pipeline");
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
      <button
        onClick={handleSubmit}
        style={{
          background: "#2563eb",
          color: "#fff",
          border: "none",
          padding: "12px 24px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: 600,
        }}>
        Submit Pipeline
      </button>
    </div>
  );
};
