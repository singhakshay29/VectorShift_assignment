// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        onMouseEnter={(e)=>{
          e.currentTarget.style.transform="translateY(-2px)"
        }}
        style={{ 
          cursor: "grab",
          width: 120,
          height: 70,
          borderRadius: 12,
          background: "#1e293b",
          border: "1px solid #334155",
          color: "#fff",
          boxShadow: "0 4px 12px rgba(0,0,0,.25)",
        }} 
        draggable
      >
          <span style={{ color: '#fff' }}>{label}</span>
      </div>
    );
  };
  