import { type FormEvent, useState } from 'react';
import { api } from './services/apiClient';

function Header() {
  return (
    <header className="topbar">
      <a className="brand" href="/"><img src="/clockit-logo.png" alt="ClockIt! Time & Attendance" /></a>
      <a className="staff-link" href="#staff">Staff portal <span aria-hidden="true">-&gt;</span></a>
    </header>
  );
}

function ClockInForm() {
  const [driverCode, setDriverCode] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [mileage, setMileage] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  function resetForm() {
    setDriverCode('');
    setVehicleId('');
    setMileage('');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      await api('/attendance/clock-in', {
        method: 'POST',
        body: JSON.stringify({ driverCode, vehicleId, openingMileage: Number(mileage) }),
      });
      setMessage('Clock-in recorded successfully.');
      resetForm();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to clock in.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="card" aria-labelledby="clock-in-title">
      <div className="card-heading">
        <div><p className="eyebrow">DRIVER ACCESS</p><h2 id="clock-in-title">Clock in</h2></div>
        <div className="qr-mark" aria-hidden="true">QR</div>
      </div>

      <form onSubmit={handleSubmit}>
        <label>Driver Code<input required value={driverCode} placeholder="e.g. DRV-1042" onChange={(event) => setDriverCode(event.target.value.toUpperCase())} /></label>
        <label>Vehicle registration or ID<input required value={vehicleId} placeholder="e.g. KDA 123A" onChange={(event) => setVehicleId(event.target.value)} /></label>
        <label>Opening mileage <span>(km)</span><input required min="0" type="number" value={mileage} placeholder="0" onChange={(event) => setMileage(event.target.value)} /></label>
        <button disabled={loading} type="submit">{loading ? 'Recording...' : 'Clock in'} <span aria-hidden="true">-&gt;</span></button>
        {message && <p className="message" role="status">{message}</p>}
      </form>

      <p className="privacy">Your attendance and vehicle details are securely recorded.</p>
    </section>
  );
}

function Intro() {
  return (
    <section className="intro">
      <p className="eyebrow">TIME &amp; ATTENDANCE</p>
      <h1>Start your shift<br /><em>in seconds.</em></h1>
      <p className="subtitle">Use your Driver Code to clock in. You can open this page directly or scan your workplace QR code.</p>
      <div className="status-card"><span className="status-dot" />Clock-in service available</div>
    </section>
  );
}

export default function App() {
  return (
    <div className="page">
      <Header />
      <main className="layout"><Intro /><ClockInForm /></main>
      <footer>ClockIt! - Driver attendance management</footer>
    </div>
  );
}
