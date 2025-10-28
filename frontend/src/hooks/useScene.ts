import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchAssets, fetchScene } from "../api";
import { Asset, SceneObject } from "../types";

function generateId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `object-${Math.random().toString(36).slice(2, 9)}`;
}

interface UseSceneState {
  assets: Asset[];
  objects: SceneObject[];
  selectedObjectId: string | null;
  loading: boolean;
  error: string | null;
  selectObject: (id: string | null) => void;
  addObject: (assetId: string) => void;
  updateObjectPosition: (id: string, position: [number, number, number]) => void;
  removeObject: (id: string) => void;
}

export function useScene(): UseSceneState {
  const [assets, setAssets] = useState<Asset[]>([]);
  const [objects, setObjects] = useState<SceneObject[]>([]);
  const [selectedObjectId, setSelectedObjectId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [assetResponse, sceneResponse] = await Promise.all([
          fetchAssets(),
          fetchScene(),
        ]);
        setAssets(assetResponse);
        setObjects(sceneResponse.objects);
      } catch (err) {
        console.error(err);
        setError("Failed to load scene data.");
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const selectObject = useCallback((id: string | null) => {
    setSelectedObjectId(id);
  }, []);

  const addObject = useCallback(
    (assetId: string) => {
      const asset = assets.find((item) => item.id === assetId);
      if (!asset) {
        console.warn(`Unknown asset ${assetId}`);
        return;
      }

      const nextObject: SceneObject = {
        id: generateId(),
        assetId: asset.id,
        position: [0, asset.geometry === "sphere" ? 1 : 0.5, 0],
      };

      setObjects((prev) => [...prev, nextObject]);
      setSelectedObjectId(nextObject.id);
    },
    [assets],
  );

  const updateObjectPosition = useCallback(
    (id: string, position: [number, number, number]) => {
      setObjects((prev) =>
        prev.map((object) => (object.id === id ? { ...object, position } : object)),
      );
    },
    [],
  );

  const removeObject = useCallback((id: string) => {
    setObjects((prev) => prev.filter((object) => object.id !== id));
    setSelectedObjectId((prev) => (prev === id ? null : prev));
  }, []);

  return useMemo(
    () => ({
      assets,
      objects,
      selectedObjectId,
      loading,
      error,
      selectObject,
      addObject,
      updateObjectPosition,
      removeObject,
    }),
    [
      assets,
      objects,
      selectedObjectId,
      loading,
      error,
      selectObject,
      addObject,
      updateObjectPosition,
      removeObject,
    ],
  );
}
