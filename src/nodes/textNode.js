// textNode.js

import { useState } from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "");

  const extractVariables = (text) => {
    const regex =
      /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;

    return [
      ...new Set(
        [...text.matchAll(regex)].map((m) => m[1])
      ),
    ];
  };

  const variables = extractVariables(currText);

  const lineCount = Math.max(
    currText.split("\n").length,
    3
  );

  const nodeHeight = Math.max(
    180,
    120 + lineCount * 24 + variables.length * 25
  );

  const dynamicHandles = variables.map(
    (variable, index) => ({
      type: "target",
      position: Position.Left,
      id: `${id}-${variable}`,
      style: {
        top: `${60 + index * 28}px`,
      },
    })
  );

  return (
    <BaseNode
      title="Text"
      height={nodeHeight}
      handles={[
        ...dynamicHandles,
        {
          type: "source",
          position: Position.Right,
          id: `${id}-output`,
        },
      ]}
    >
      <textarea
        value={currText}
        onChange={(e) => setCurrText(e.target.value)}
       placeholder="Type text here. Use {{variable}} syntax..."
        style={{
          width: "100%",
          minHeight: "90px",
          resize: "vertical",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #475569",
          background: "#0f172a",
          color: "#fff",
          boxSizing: "border-box",
        }}
      />

      {variables.length > 0 && (
        <div
          style={{
            marginTop: 8,
            fontSize: 12,
            color: "#94a3b8",
          }}
        >
          Variables: {variables.join(", ")}
        </div>
      )}
    </BaseNode>
  );
};