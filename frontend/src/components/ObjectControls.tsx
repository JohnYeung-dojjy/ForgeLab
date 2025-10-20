import { useMemo } from "react";
import { Asset, SceneObject } from "../types";

interface ObjectControlsProps {
  object: SceneObject;
  asset: Asset | undefined;
  onChange: (position: [number, number, number]) => void;
  onClose: () => void;
}

const SLIDER_CONFIG = {
  min: -10,
  max: 10,
  step: 0.1,
} as const;

export function ObjectControls(props: ObjectControlsProps) {
  const { object, asset, onChange, onClose } = props;

  const [x, y, z] = object.position;

  const title = useMemo(() => {
    if (!asset) {
      return "Object";
    }
    return `${asset.name} (${asset.id})`;
  }, [asset]);

  return (
    <aside className="controls-panel">
      <header>
        <h3>{title}</h3>
        <button type="button" onClick={onClose}>
          Close
        </button>
      </header>
      <div className="slider-group">
        <label htmlFor="slider-x">
          X Axis: <strong>{x.toFixed(2)}</strong>
        </label>
        <input
          id="slider-x"
          type="range"
          min={SLIDER_CONFIG.min}
          max={SLIDER_CONFIG.max}
          step={SLIDER_CONFIG.step}
          value={x}
          onChange={(event) =>
            onChange([Number(event.target.value), y, z] as [number, number, number])
          }
        />
      </div>
      <div className="slider-group">
        <label htmlFor="slider-y">
          Y Axis: <strong>{y.toFixed(2)}</strong>
        </label>
        <input
          id="slider-y"
          type="range"
          min={0}
          max={SLIDER_CONFIG.max}
          step={SLIDER_CONFIG.step}
          value={y}
          onChange={(event) =>
            onChange([x, Number(event.target.value), z] as [number, number, number])
          }
        />
      </div>
      <div className="slider-group">
        <label htmlFor="slider-z">
          Z Axis: <strong>{z.toFixed(2)}</strong>
        </label>
        <input
          id="slider-z"
          type="range"
          min={SLIDER_CONFIG.min}
          max={SLIDER_CONFIG.max}
          step={SLIDER_CONFIG.step}
          value={z}
          onChange={(event) =>
            onChange([x, y, Number(event.target.value)] as [number, number, number])
          }
        />
      </div>
    </aside>
  );
}
