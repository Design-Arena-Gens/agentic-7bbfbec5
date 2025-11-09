import { useState, useEffect, useRef } from 'react'
import WormholeVisualization from '../components/WormholeVisualization'
import TheoryExplanation from '../components/TheoryExplanation'

export default function Home() {
  const [animationSpeed, setAnimationSpeed] = useState(1)
  const [showForces, setShowForces] = useState(true)
  const [showSingularity, setShowSingularity] = useState(true)

  return (
    <div className="container">
      <header>
        <h1>Einstein-Rosen Bridge Theory</h1>
        <p className="subtitle">Black Hole ↔ Wormhole ↔ White Hole Connection</p>
      </header>

      <main>
        <div className="visualization-section">
          <WormholeVisualization
            animationSpeed={animationSpeed}
            showForces={showForces}
            showSingularity={showSingularity}
          />

          <div className="controls">
            <div className="control-group">
              <label>Animation Speed: {animationSpeed.toFixed(1)}x</label>
              <input
                type="range"
                min="0.1"
                max="3"
                step="0.1"
                value={animationSpeed}
                onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))}
              />
            </div>

            <div className="control-group checkbox">
              <label>
                <input
                  type="checkbox"
                  checked={showForces}
                  onChange={(e) => setShowForces(e.target.checked)}
                />
                Show Force Vectors
              </label>
            </div>

            <div className="control-group checkbox">
              <label>
                <input
                  type="checkbox"
                  checked={showSingularity}
                  onChange={(e) => setShowSingularity(e.target.checked)}
                />
                Show Singularity Region
              </label>
            </div>
          </div>
        </div>

        <TheoryExplanation />
      </main>

      <style jsx>{`
        .container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0a0a1a 0%, #1a0a2e 50%, #0a0a1a 100%);
          color: #fff;
          padding: 20px;
        }

        header {
          text-align: center;
          padding: 40px 20px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          margin-bottom: 40px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        h1 {
          font-size: 3rem;
          margin: 0;
          background: linear-gradient(45deg, #00d4ff, #7b2ff7, #ff006e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .subtitle {
          font-size: 1.2rem;
          margin: 10px 0 0 0;
          color: #a0a0a0;
        }

        main {
          max-width: 1400px;
          margin: 0 auto;
        }

        .visualization-section {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 20px;
          padding: 30px;
          margin-bottom: 40px;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .controls {
          margin-top: 30px;
          display: flex;
          gap: 30px;
          flex-wrap: wrap;
          justify-content: center;
          padding: 20px;
          background: rgba(0, 0, 0, 0.3);
          border-radius: 15px;
        }

        .control-group {
          display: flex;
          flex-direction: column;
          gap: 10px;
          min-width: 250px;
        }

        .control-group.checkbox {
          flex-direction: row;
          align-items: center;
          min-width: auto;
        }

        label {
          font-size: 1rem;
          color: #ddd;
        }

        input[type="range"] {
          width: 100%;
          height: 6px;
          border-radius: 3px;
          background: rgba(255, 255, 255, 0.2);
          outline: none;
        }

        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #00d4ff;
          cursor: pointer;
        }

        input[type="checkbox"] {
          width: 20px;
          height: 20px;
          cursor: pointer;
          margin-right: 10px;
        }

        @media (max-width: 768px) {
          h1 {
            font-size: 2rem;
          }

          .subtitle {
            font-size: 1rem;
          }

          .controls {
            flex-direction: column;
            gap: 20px;
          }
        }
      `}</style>
    </div>
  )
}
