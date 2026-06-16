// submit.js

export const SubmitButton = () => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}>
      <button
        style={{
          background: "#2563eb",
          color: "#fff",
          border: "none",
          padding: "12px 24px",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: 600,
        }}
        type='submit'>
         Submit Pipeline
      </button>
    </div>
  );
};
