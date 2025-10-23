import { Suspense, useCallback, useMemo } from "react";
import { Canvas, ThreeEvent } from "@react-three/fiber";
import { OrbitControls, Environment, ContactShadows } from "@react-three/drei";
import { Asset, SceneObject } from "../types";

interface ObjectCanvasProps {
  assets: Asset[];
  objects: SceneObject[];
  selectedObjectId: string | null;
  onSelectObject: (id: string | null) => void;
}

function SceneObjectMesh(props: {
  asset: Asset;
  object: SceneObject;
  isSelected: boolean;
  onSelect: (id: string) => void;
}) {
  const { asset, object, isSelected, onSelect } = props;
  const color = isSelected ? "#38bdf8" : "#f1f5f9";

  const handleClick = useCallback(
    (event: ThreeEvent<MouseEvent>) => {
      event.stopPropagation(); // Prevent the ground plane from clearing the selection.
      onSelect(object.id);
    },
    [object.id, onSelect],
  );

  const geometry = useMemo(() => {
    switch (asset.geometry) {
      case "sphere":
        return (
          <mesh position={object.position} onClick={handleClick}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
      case "cone":
        return (
          <mesh position={object.position} onClick={handleClick}>
            <coneGeometry args={[1, 2, 32]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
      case "box":
      default:
        return (
          <mesh position={object.position} onClick={handleClick}>
            <boxGeometry args={[1.5, 1.5, 1.5]} />
            <meshStandardMaterial color={color} />
          </mesh>
        );
    }
  }, [asset.geometry, color, handleClick, object.position]);

  return geometry;
}

function SceneContent(props: ObjectCanvasProps) {
  const { assets, objects, onSelectObject, selectedObjectId } = props;

  const assetMap = useMemo(
    () => new Map(assets.map((asset) => [asset.id, asset])),
    [assets],
  );

  return (
    <>
      <color attach="background" args={["#0f172a"]} />
      <ambientLight intensity={0.45} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={0.9}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
        onClick={() => onSelectObject(null)}
      >
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>

      {objects.map((object) => {
        const asset = assetMap.get(object.assetId);
        if (!asset) {
          return null;
        }

        return (
          <SceneObjectMesh
            key={object.id}
            asset={asset}
            object={object}
            isSelected={selectedObjectId === object.id}
            onSelect={onSelectObject}
          />
        );
      })}

      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.4}
        scale={40}
        blur={3}
        far={20}
      />
      <Environment preset="city" />
      <OrbitControls makeDefault />
    </>
  );
}

export function ObjectCanvas(props: ObjectCanvasProps) {
  const { assets, objects, onSelectObject, selectedObjectId } = props;

  return (
    <Canvas
      shadows
      camera={{ position: [8, 8, 8], fov: 45 }}
      onPointerMissed={(event) => {
        if (event.type === "click") {
          onSelectObject(null);
        }
      }}
    >
      <Suspense fallback={null}>
        <SceneContent
          assets={assets}
          objects={objects}
          selectedObjectId={selectedObjectId}
          onSelectObject={onSelectObject}
        />
      </Suspense>
    </Canvas>
  );
}
