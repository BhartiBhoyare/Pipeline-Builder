// draggableNode.js
import "./index.css";

export const DraggableNode = ({ type, label, icon }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.target.style.cursor = "grabbing";
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div
      id="button"
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = "grab")}
      style={{
        cursor: "grab",
        minWidth: "100px",
        height: "48px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: "12px",
        boxShadow: "0 5px 5px rgba(169, 169, 171, 1)",
        padding: "1px 8px",
        border: "1.5px solid #414043ff",
      }}
      draggable
    >
      <span
        style={{
          color: "#faf9f9ff",
          fontWeight: 600,
          fontSize: "14px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "6px",
        }}
      >
        {icon}
        {label}
      </span>
    </div>
  );
};
