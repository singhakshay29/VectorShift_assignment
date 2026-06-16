// outputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import BaseNode from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const [name, setName] = useState(
    data?.outputName ||
      id.replace("customOutput-", "output_")
  );

  const [type, setType] = useState(
    data?.outputType || "Text"
  );

  return (
    <BaseNode
      title={"Input"}
      handles={[
        { type: "target", position: Position.Right, id: `${id}-value` },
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
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option>Text</option>
          <option>Image</option>
        </select>
      </label>
      </BaseNode>
  );
}
