export type AssetGeometry = "box" | "sphere" | "cone";

export interface Asset {
  id: string;
  name: string;
  category: string;
  geometry: AssetGeometry;
}

export interface SceneObject {
  id: string;
  assetId: string;
  position: [number, number, number];
}
