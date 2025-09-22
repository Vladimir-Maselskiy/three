import { useMemo, useState } from 'react'
import Scene from './Scene'
import './App.css'

const cubeColors = ['#4ade80', '#38bdf8', '#f472b6', '#facc15']
const cubeMaterials = [
  { value: 'standard', label: 'Standard' },
  { value: 'phong', label: 'Phong' },
  { value: 'toon', label: 'Toon' },
]

function App() {
  const [cubeColor, setCubeColor] = useState('#4ade80')
  const [lightIntensity, setLightIntensity] = useState(1.5)
  const [rotationSpeed, setRotationSpeed] = useState(1)
  const [cubeMaterial, setCubeMaterial] = useState('standard')

  const nextCubeColor = useMemo(() => {
    const currentIndex = cubeColors.indexOf(cubeColor)
    const safeIndex = currentIndex === -1 ? 0 : currentIndex
    return cubeColors[(safeIndex + 1) % cubeColors.length]
  }, [cubeColor])

  const handleCycleCubeColor = () => {
    setCubeColor(nextCubeColor)
  }

  return (
    <div className="layout">
      <aside className="control-panel">
        <h2>Scene Controls</h2>
        <div className="control">
          <label htmlFor="cube-color">Cube color</label>
          <input
            id="cube-color"
            type="color"
            value={cubeColor}
            onChange={(event) => setCubeColor(event.target.value)}
          />
          <button type="button" onClick={handleCycleCubeColor} className="control__button">
            Cycle preset
          </button>
        </div>

        <div className="control">
          <label htmlFor="light-intensity">Light intensity</label>
          <input
            id="light-intensity"
            type="range"
            min="0.5"
            max="2.5"
            step="0.05"
            value={lightIntensity}
            onChange={(event) => setLightIntensity(Number(event.target.value))}
          />
          <span className="control__value">{lightIntensity.toFixed(2)}</span>
        </div>

        <div className="control">
          <label htmlFor="rotation-speed">Rotation speed</label>
          <input
            id="rotation-speed"
            type="range"
            min="0"
            max="2"
            step="0.05"
            value={rotationSpeed}
            onChange={(event) => setRotationSpeed(Number(event.target.value))}
          />
          <span className="control__value">{rotationSpeed.toFixed(2)}x</span>
        </div>

        <div className="control">
          <label htmlFor="cube-material">Cube material</label>
          <select
            id="cube-material"
            value={cubeMaterial}
            onChange={(event) => setCubeMaterial(event.target.value)}
          >
            {cubeMaterials.map((material) => (
              <option key={material.value} value={material.value}>
                {material.label}
              </option>
            ))}
          </select>
        </div>
      </aside>

      <main className="scene-container">
        <Scene
          cubeColor={cubeColor}
          cubeMaterial={cubeMaterial}
          lightIntensity={lightIntensity}
          rotationSpeed={rotationSpeed}
          onCubeColorCycle={handleCycleCubeColor}
        />
      </main>
    </div>
  )
}

export default App
