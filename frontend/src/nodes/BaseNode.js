// BaseNode.js
import { Handle, Position } from "reactflow";

export const BaseNode = ({
  title,
  icon,
  children,
  inputs = [],
  outputs = [],
}) => {
  return (
    <div
      style={{
        width: 220,
        padding: 12,
        borderRadius: 14,
        backgroundColor: "#0a0a0aff",
        border: "1px solid #545456ff",
        boxShadow: "0 5px 10px #818084ff",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          fontWeight: 700,
          fontSize: "18px",
          color: "white",
          marginBottom: 12,
          textAlign: "center",
        }}
      >
        {icon}
        {title}
      </div>

      <div style={{ margin: "5px 10px" }}>{children}</div>

      {inputs.map((id, index) => (
        <Handle
          key={id}
          type="target"
          position={Position.Left}
          id={id}
          style={{
            background: "#0f0f10ff",
            width: 12,
            height: 12,
            borderRadius: "50%",
            border: "2px solid #FFFFFF",
            top: 50 + index * 24,
          }}
        />
      ))}

      {outputs.map((id, index) => (
        <Handle
          key={id}
          type="source"
          position={Position.Right}
          id={id}
          style={{
            background: "#0f0f10ff",
            width: 12,
            height: 12,
            borderRadius: "50%",
            border: "2px solid #FFFFFF",
            top: 50 + index * 24,
          }}
        />
      ))}
    </div>
  );
};
