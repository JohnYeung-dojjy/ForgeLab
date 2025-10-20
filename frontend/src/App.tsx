import { useMemo } from "react";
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
        <section>
          <h2>Scene Objects</h2>
          <div className="asset-list">
            {objects.map((object) => (
              <div
                key={object.id}
                className="asset-card"
                style={
                  object.id === selectedObjectId
                    ? { border: "1px solid #38bdf8" }
                    : undefined
                }
              >
                <span>{object.id}</span>
                <button type="button" onClick={() => selectObject(object.id)}>
                  Focus
                </button>
              </div>
            ))}
            {!objects.length && !loading && <p>No objects in scene.</p>}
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
