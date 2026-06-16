// textNode.js

import { useState } from "react";
import { Position } from "reactflow";
import BaseNode from "./BaseNode";

export const TextNode = ({ id, data }) => {
  const [text, setText] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );

  return (
    <BaseNode
      title={"Input"}
      handles={[
        { type: "source", position: Position.Right, id: `${id}-value` },
      ]}>
      <div>
        <label>
          Text:
          <input
            style={{
              width: "100%",
              marginTop: 4,
              padding: 8,
              borderRadius: 6,
              border: "1px solid #475569",
              background: "#0f172a",
              color: "#fff",
              resize:"none"
            }}
            type='text'
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={3}
          />
        </label>
      </div>
    </BaseNode>
  );
};
