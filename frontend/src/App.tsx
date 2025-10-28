import { useEffect, useMemo } from "react";
import { ObjectCanvas } from "./components/ObjectCanvas";
import { ObjectControls } from "./components/ObjectControls";
import { useScene } from "./hooks/useScene";

function App() {
  const {
    assets,
    objects,
    selectedObjectId,
    loading,
    error,
    selectObject,
    addObject,
    updateObjectPosition,
    removeObject,
  } = useScene();

  const selectedObject = useMemo(
    () => objects.find((item) => item.id === selectedObjectId) ?? null,
    [objects, selectedObjectId],
  );

  const selectedAsset = useMemo(
    () =>
      selectedObject
        ? assets.find((item) => item.id === selectedObject.assetId)
        : undefined,
    [assets, selectedObject],
  );

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Delete" && selectedObjectId) {
        removeObject(selectedObjectId);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [removeObject, selectedObjectId]);

  return (
    <div className="app-container">
      <aside className="sidebar">
        <header>
          <h1>Apera 3D Editor</h1>
          <p>Select an asset to add, then click an object to edit its position.</p>
        </header>
        {loading && <p>Loading assets…</p>}
        {error && <p style={{ color: "#f87171" }}>{error}</p>}
        <section>
          <h2>Asset Library</h2>
          <div className="asset-list">
            {assets.map((asset) => (
              <div className="asset-card" key={asset.id}>
                <span>{asset.name}</span>
                <button type="button" onClick={() => addObject(asset.id)}>
                  Add
                </button>
              </div>
            ))}
            {!assets.length && !loading && <p>No assets available.</p>}
          </div>
        </section>
      </aside>

      <div className="scene-container">
        <ObjectCanvas
          assets={assets}
          objects={objects}
          onSelectObject={selectObject}
          selectedObjectId={selectedObjectId}
        />

        {selectedObject && (
          <ObjectControls
            object={selectedObject}
            asset={selectedAsset}
            onChange={(position) => updateObjectPosition(selectedObject.id, position)}
            onClose={() => selectObject(null)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
