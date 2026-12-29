export const AppBar = ({
  openSettings,
  showLog,
}: {
  openSettings: () => void;
  showLog: () => void;
}) => {
  return (
    <>
      <header
        style={{
          gridArea: "appbar",
          position: "relative",
          minWidth: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          background: "#222",
          color: "white",
          zIndex: 100,
        }}
      >
        <div
          style={{
            fontSize: "20px",
          }}
        >
          <h1>Splendor</h1>
        </div>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            style={{
              cursor: "pointer",
            }}
            onClick={openSettings}
          >
            Settings
          </button>
          <button
            style={{
              cursor: "pointer",
            }}
            onClick={showLog}
          >
            Log
          </button>
        </div>
      </header>
    </>
  );
};
