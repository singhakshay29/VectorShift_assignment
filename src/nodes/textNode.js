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
        <span>Text</span>
      </div>
      <div>
        <label>
          Text:
          <input type='text' value={text} onChange={(e)=>setText(e.target.value)} />
        </label>
      </div>
    </BaseNode>
  );
};
