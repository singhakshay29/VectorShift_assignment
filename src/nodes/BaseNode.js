import React from "react";
import { Handle } from "reactflow";

export default function BaseNode({ title, children, handles = [] }) {
  return (
    <div style={{ width: 200, height: 80, border: "1px solid black" }}>
      {handles.map((handle) => (
        <Handle
          key={handle.id}
          type={handle.type}
          position={handle.position}
          id={handle.id}
          style={handle.style}
        />
      ))}
      <div>
        <strong>{title}</strong>
      </div>

      <div>{children}</div>
    </div>
  );
}
