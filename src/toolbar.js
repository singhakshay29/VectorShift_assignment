// toolbar.js

import { DraggableNode } from "./draggableNode";

export const PipelineToolbar = () => {
  return (
    <div style={{ background: "#111827",
        padding: "16px",
        borderBottom: "1px solid #374151", }}>
      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
        }}>
        <DraggableNode type='customInput' label='Input' />
        <DraggableNode type='llm' label='LLM' />
        <DraggableNode type='customOutput' label='Output' />
        <DraggableNode type='text' label='Text' />
        <DraggableNode type='api' label='API' />
        <DraggableNode type='database' label='Database' />
        <DraggableNode type='email' label='Email' />
        <DraggableNode type='image' label='Image' />
        <DraggableNode type='condition' label='Condition' />
      </div>
    </div>
  );
};
