from __future__ import annotations

from dataclasses import asdict, dataclass
from typing import List

from flask import Flask, jsonify
from flask_cors import CORS


@dataclass(frozen=True)
class Asset:
    id: str
    name: str
    category: str
    geometry: str  # Used by the frontend to decide which primitive to render.


@dataclass
class SceneObject:
    id: str
    asset_id: str
    position: List[float]


ASSETS: list[Asset] = [
    Asset(id="cube", name="Cube", category="Primitive", geometry="box"),
    Asset(id="sphere", name="Sphere", category="Primitive", geometry="sphere"),
    Asset(id="cone", name="Cone", category="Primitive", geometry="cone"),
]

# Start the scene with a single cube in the origin to demonstrate the API shape.
SCENE_OBJECTS: list[SceneObject] = [
    SceneObject(id="object-1", asset_id="cube", position=[0.0, 0.5, 0.0]),
]


def create_app() -> Flask:
    app = Flask(__name__)
    CORS(app)

    @app.get("/healthz")
    def healthcheck():
        return jsonify({"status": "ok"})

    @app.get("/assets")
    def list_assets():
        return jsonify([asdict(asset) for asset in ASSETS])

    @app.get("/scene")
    def get_scene():
        return jsonify({"objects": [asdict(obj) for obj in SCENE_OBJECTS]})

    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001, debug=True)
