import axios from "axios";
import { Asset, SceneObject } from "./types";

const api = axios.create({
  baseURL: "/api",
});

export async function fetchAssets(): Promise<Asset[]> {
  const response = await api.get<Asset[]>("/assets");
  return response.data;
}

export interface SceneResponse {
  objects: SceneObject[];
}

export async function fetchScene(): Promise<SceneResponse> {
  const response = await api.get<SceneResponse>("/scene");
  return response.data;
}
