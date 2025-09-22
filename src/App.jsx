import Scene from './Scene'
import './App.css'

function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1>Three.js MVP</h1>
        <p>Rotate the scene with your mouse to verify the controls.</p>
      </header>
      <div className="app__canvas">
        <Scene />
      </div>
    </div>
  )
}

export default App
