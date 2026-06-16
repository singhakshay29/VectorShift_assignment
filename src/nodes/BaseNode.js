import React from "react";
import { Handle } from "reactflow";

export default function BaseNode({
  title,
  children,
  handles = [],
  height = 120,
}) {
  return (
    <div
      style={{
        width: 240,
        minHeight: height,
        background: "#1e293b",
        border: "1px solid #334155",
        borderRadius: "12px",
        padding: "12px",
        color: "#f8fafc",
        boxShadow: "0 8px 24px rgba(0,0,0,.25)",
        position: "relative",
      }}
    >
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={{
            ...handle.style,
            width: 10,
            height: 10,
            background: "#3b82f6",
          }}
        />
      ))}

      <div>
        <strong
          style={{
            display: "block",
            fontWeight: 600,
            marginBottom: 10,
          }}
        >
          {title}
        </strong>
      </div>

      <div>{children}</div>
    </div>
  );
}