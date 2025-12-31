// submit.js
import "./index.css";
import { useStore } from "./store";

export const SubmitButton = () => {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    // 🔥 CLEAN DATA (IMPORTANT)
    const cleanNodes = nodes.map((n) => ({
      id: n.id,
      type: n.type,
    }));

    const cleanEdges = edges.map((e) => ({
      source: e.source,
      target: e.target,
    }));

    console.log("SENDING:", cleanNodes, cleanEdges);

    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nodes: cleanNodes,
          edges: cleanEdges,
        }),
      });

      console.log("STATUS:", response.status);

      const result = await response.json();
      console.log("RESULT:", result);

      alert(
        `Pipeline Summary\n\n` +
          `Nodes: ${result.num_nodes}\n` +
          `Edges: ${result.num_edges}\n` +
          `Is DAG: ${result.is_dag ? "Yes" : "No"}`
      );
    } catch (err) {
      console.error("ERROR:", err);
      alert("Failed to submit pipeline");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "1.5rem" }}>
      <button className="submitbutton" type="button" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};
