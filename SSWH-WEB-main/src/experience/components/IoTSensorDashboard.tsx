import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { DemoBadge } from '@/components/ui/DemoBadge'

const readings = [
  { label: 'Tank T1 level', value: '75%', detail: 'Ultrasonic probe', state: 'normal' },
  { label: 'Tank T2 level', value: '85%', detail: 'Overhead sensor', state: 'normal' },
  { label: 'Inlet flow', value: '18.4', unit: 'L/min', detail: 'Flow meter', state: 'live' },
  { label: 'Line pressure', value: '2.5', unit: 'bar', detail: 'Pump 2 outlet', state: 'stable' },
  { label: 'Water pH', value: '7.1', detail: 'pH probe', state: 'normal' },
  { label: 'Turbidity', value: '0.30', unit: 'NTU', detail: 'Filter outlet', state: 'clear' },
  { label: 'Dissolved solids', value: '150 ppm', detail: 'TDS sensor', state: 'normal' },
]

export function IoTSensorDashboard() {
  return (
    <aside
      className="sswh-iot-dashboard"
      data-testid="iot-sensor-dashboard"
      aria-label="Simulated IoT sensor dashboard"
    >
      <div className="sswh-iot-dashboard__status">
        <span>
          <i aria-hidden="true" />
          Network online
        </span>
        <DemoBadge
          label="SIMULATED DEMO DATA"
          size="sm"
          className="border-[#5494DA]/40 bg-[#5494DA]/15 text-[#86CEFA]"
        />
      </div>
      <h2>Water system telemetry</h2>
      <p className="sswh-iot-dashboard__gateway">
        Simulated demonstration data — no live hardware connected.
      </p>

      <div className="sswh-iot-dashboard__readings">
        {readings.map((reading) => (
          <section className="sswh-iot-dashboard__reading" key={reading.label}>
            <span>{reading.label}</span>
            <strong>
              {reading.value}
              {reading.unit && <small> {reading.unit}</small>}
            </strong>
            <span>{reading.detail} · {reading.state}</span>
          </section>
        ))}
      </div>

      <div className="sswh-iot-dashboard__chart">
        <div>
          <span>Flow · last hour (simulated)</span>
          <strong>18.4 L/min</strong>
        </div>
        <svg viewBox="0 0 280 54" role="img" aria-label="Stable water flow over the last hour">
          <path
            d="M0 39 C20 36 24 24 43 29 S68 42 88 32 112 18 130 26 157 39 176 28 199 17 218 24 250 32 280 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 39 C20 36 24 24 43 29 S68 42 88 32 112 18 130 26 157 39 176 28 199 17 218 24 250 32 280 12 V54 H0 Z"
            fill="currentColor"
            opacity="0.14"
          />
        </svg>
      </div>
      <div className="sswh-iot-dashboard__footer-row">
        <p className="sswh-iot-dashboard__footer">ESP32 gateway · MQTT link · 8 sensor nodes</p>
        <Link to="/login" className="sswh-iot-dashboard__cta">
          <span>Full SCADA Demo</span>
          <ArrowRight className="h-3 w-3" />
        </Link>
      </div>
    </aside>
  )
}
