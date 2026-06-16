// inputNode.js

import { useState } from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export const InputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );

  const [type, setType] = useState(data?.inputType || "Text");

  return (
    <BaseNode
      title={"Input"}
      handles={[
        { type: "source", position: Position.Right, id: `${id}-value` },
      ]}>
      <label>
        Name:
        <input
          style={{
            width: "100%",
            marginTop: 4,
            padding: 8,
            borderRadius: 6,
            border: "1px solid #475569",
            background: "#0f172a",
            color: "#fff",
          }}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        Type:
        <select
          style={{
            width: "100%",
            marginTop: 4,
            padding: 8,
            borderRadius: 6,
            border: "1px solid #475569",
            background: "#0f172a",
            color: "#fff",
          }}
          value={type}
          onChange={(e) => setType(e.target.value)}>
          <option value='Text'>Text</option>
          <option value='File'>File</option>
        </select>
      </label>
    </BaseNode>
  );
};
