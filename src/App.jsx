import { useState } from 'react'
import marvelLogo from './assets/marvellogo.jpg'
import './App.css'

function Navbar({ activePage, setActivePage }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      <button className="brand" type="button" onClick={() => setActivePage('home')}>
        <img className="brand-logo" src={marvelLogo} alt="Marvel logo" />
        <span>Benitez React Activity Portal</span>
      </button>
      <div className="nav-links">
        <button className={activePage === 'home' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setActivePage('home')}>Home</button>
        <button className={activePage === 'activity3' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setActivePage('activity3')}>Activity 3</button>
        <button className={activePage === 'activity4' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setActivePage('activity4')}>Activity 4</button>
        <button className={activePage === 'activity5' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setActivePage('activity5')}>Activity 5</button>
        <button className={activePage === 'activity6' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setActivePage('activity6')}>Activity 6</button>
        <button className={activePage === 'activity7' ? 'nav-link active' : 'nav-link'} type="button" onClick={() => setActivePage('activity7')}>Activity 7</button>
      </div>
    </nav>
  )
}

function ActivityFrame({ page, number, title, description, children }) {
  return (
    <main className="activity-page">
      <div className="page-heading">
        <p className="eyebrow">{page} / Activity {number}</p>
        <h1>{title}</h1>
        <p className="lede">{description}</p>
      </div>
      {children}
    </main>
  )
}

function Panel({ title, children, className = '' }) {
  return <section className={`panel ${className}`}><h2>{title}</h2>{children}</section>
}

function Home({ setActivePage }) {
  return (
    <main className="home-page">
      <div className="home-copy">
        <p className="eyebrow">Practical Activity Portal</p>
        <h1>Small programs.<br /><em>Real decisions.</em></h1>
        <p className="lede">A collection of five beginner-friendly React activities built around forms, validation, conditions, and useful results.</p>
        <button className="primary-button" type="button" onClick={() => setActivePage('activity3')}>Start with Activity 3 <span aria-hidden="true">-&gt;</span></button>
      </div>
      <div className="home-index">
        <p className="index-label">Your activity index</p>
        <button type="button" onClick={() => setActivePage('activity3')}><strong>03</strong><span>Login Authentication</span><span>-&gt;</span></button>
        <button type="button" onClick={() => setActivePage('activity4')}><strong>04</strong><span>Student Grade Evaluation</span><span>-&gt;</span></button>
        <button type="button" onClick={() => setActivePage('activity5')}><strong>05</strong><span>Password Strength Checker</span><span>-&gt;</span></button>
        <button type="button" onClick={() => setActivePage('activity6')}><strong>06</strong><span>Electricity Bill Calculator</span><span>-&gt;</span></button>
        <button type="button" onClick={() => setActivePage('activity7')}><strong>07</strong><span>Employee Attendance Checker</span><span>-&gt;</span></button>
      </div>
    </main>
  )
}

function LoginActivity() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  function handleLogin(event) {
    event.preventDefault()
    if (!username.trim() && !password) setMessage('Please enter username and password.')
    else if (username === 'admin' && password === '1234') { setIsLoggedIn(true); setMessage('Login successful!') }
    else setMessage('Invalid username or password.')
  }

  function handleLogout() { setIsLoggedIn(false); setUsername(''); setPassword(''); setMessage('') }

  return <ActivityFrame page="Forms & State" number="3" title="Login authentication" description="A simple sign-in flow with validation and conditional access.">
    <div className="activity-grid">
      <Panel title={isLoggedIn ? 'Session active' : 'Sign in'}>
        {!isLoggedIn ? <form onSubmit={handleLogin} className="form-stack">
          <label>Username<input value={username} onChange={(event) => setUsername(event.target.value)} placeholder="admin" /></label>
          <label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="1234" /></label>
          <button className="primary-button" type="submit">Login</button>
          <p className="hint">Demo credentials: admin / 1234</p>
        </form> : <div className="success-block"><span className="status-dot">✓</span><p>Welcome back, <strong>{username}</strong>.</p><button className="secondary-button" type="button" onClick={handleLogout}>Logout</button></div>}
      </Panel>
      <Panel title="Result panel" className={message.includes('successful') ? 'result success' : message ? 'result error' : 'result empty'}>
        <p>{message || 'Your validation message will appear here.'}</p>
      </Panel>
    </div>
  </ActivityFrame>
}

function GradeActivity() {
  const [name, setName] = useState(''); const [score, setScore] = useState(''); const [result, setResult] = useState(null)
  function evaluate(event) { event.preventDefault(); const value = Number(score); let remarks = ''
    if (!name.trim() || score === '') setResult({ error: 'Please enter a student name and score.' })
    else if (Number.isNaN(value) || value < 0 || value > 100) setResult({ error: 'Invalid score' })
    else if (value >= 90) remarks = 'Excellent'
    else if (value >= 85) remarks = 'Very Good'
    else if (value >= 80) remarks = 'Good'
    else if (value >= 75) remarks = 'Passed'
    else remarks = 'Failed'
    if (remarks) setResult({ name, score: value, remarks })
  }
  function clear() { setName(''); setScore(''); setResult(null) }
  return <ActivityFrame page="Forms & State" number="4" title="Student grade evaluation" description="Turn one score into a clear academic remark."><div className="activity-grid"><Panel title="Enter student details"><form onSubmit={evaluate} className="form-stack"><label>Student name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex Benitez" /></label><label>Score<input type="number" value={score} onChange={(event) => setScore(event.target.value)} placeholder="0 - 100" /></label><div className="button-row"><button className="primary-button" type="submit">Evaluate</button><button className="secondary-button" type="button" onClick={clear}>Clear</button></div></form></Panel><Panel title="Result panel" className={result?.error ? 'result error' : result ? 'result success' : 'result empty'}>{result ? result.error ? <p>{result.error}</p> : <dl className="result-list"><div><dt>Student name</dt><dd>{result.name}</dd></div><div><dt>Score</dt><dd>{result.score}</dd></div><div><dt>Remarks</dt><dd className="remark">{result.remarks}</dd></div></dl> : <p>Evaluate a score to see the result.</p>}</Panel></div></ActivityFrame>
}

function PasswordActivity() {
  const [password, setPassword] = useState(''); const [result, setResult] = useState(null)
  function checkPassword() { let strength = ''; if (!password) setResult({ error: 'Please enter a password.' }); else if (password.length < 6) strength = 'Weak'; else if (password.length <= 9) strength = 'Medium'; else strength = 'Strong'; if (strength) setResult({ strength, message: strength === 'Strong' ? 'Status: Strong – You can use this password.' : 'Status: Weak – Create a stronger password.' }) }
  function clear() { setPassword(''); setResult(null) }
  return <ActivityFrame page="Forms & State" number="5" title="Password strength checker" description="See how password length changes its strength status."><div className="activity-grid"><Panel title="Check a password"><div className="form-stack"><label>Password<input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Type a password" /></label><div className="button-row"><button className="primary-button" type="button" onClick={checkPassword}>Check password</button><button className="secondary-button" type="button" onClick={clear}>Clear</button></div></div></Panel><Panel title="Strength result" className={result?.error ? 'result error' : result ? 'result success' : 'result empty'}>{result?.error ? <p>{result.error}</p> : result ? <div className="strength-result"><div className="strength-meter" data-strength={result.strength}><span></span><span></span><span></span></div><p className="strength-label">{result.strength} Password</p><p>{result.message}</p></div> : <p>Check your password to see its strength.</p>}</Panel></div></ActivityFrame>
}

function BillActivity() {
  const [name, setName] = useState(''); const [consumption, setConsumption] = useState(''); const [result, setResult] = useState(null)
  function calculate(event) { event.preventDefault(); const value = Number(consumption); let rate = 0
    if (!name.trim() || consumption === '') setResult({ error: 'Please enter a customer name and consumption.' })
    else if (Number.isNaN(value) || value < 0) setResult({ error: 'Consumption must be a valid non-negative number.' })
    else if (value <= 100) rate = 10
    else if (value <= 200) rate = 12
    else if (value <= 300) rate = 15
    else rate = 18
    if (rate) { const total = value * rate; setResult({ name, value, rate, total, status: total >= 5000 ? 'High Electricity Usage' : 'Normal Electricity Usage' }) }
  }
  function clear() { setName(''); setConsumption(''); setResult(null) }
  return <ActivityFrame page="Everyday Logic" number="6" title="Electricity bill calculator" description="Calculate a tier-based household bill in Philippine pesos."><div className="activity-grid"><Panel title="Enter meter details"><form onSubmit={calculate} className="form-stack"><label>Customer name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex Benitez" /></label><label>Consumption (kWh)<input type="number" min="0" value={consumption} onChange={(event) => setConsumption(event.target.value)} placeholder="e.g. 250" /></label><div className="button-row"><button className="primary-button" type="submit">Calculate bill</button><button className="secondary-button" type="button" onClick={clear}>Clear</button></div></form></Panel><Panel title="Bill result" className={result?.error ? 'result error' : result ? 'result success' : 'result empty'}>{result ? result.error ? <p>{result.error}</p> : <dl className="result-list"><div><dt>Customer</dt><dd>{result.name}</dd></div><div><dt>Consumption</dt><dd>{result.value} kWh</dd></div><div><dt>Rate applied</dt><dd>₱{result.rate} / kWh</dd></div><div><dt>Total bill</dt><dd className="total">₱{result.total.toLocaleString('en-PH', { minimumFractionDigits: 2 })}</dd></div><div><dt>Usage status</dt><dd>{result.status}</dd></div></dl> : <p>Calculate a bill to see the breakdown.</p>}</Panel></div></ActivityFrame>
}

function AttendanceActivity() {
  const [name, setName] = useState(''); const [timeIn, setTimeIn] = useState(''); const [result, setResult] = useState(null)
  function checkAttendance(event) { event.preventDefault(); const value = Number(timeIn); let status = ''; let message = ''
    if (!name.trim() || timeIn === '') setResult({ error: 'Please enter an employee name and time in.' })
    else if (Number.isNaN(value) || value < 0) setResult({ error: 'Time in must be a valid non-negative number.' })
    else if (value <= 7) { status = 'On Time'; message = 'Status: On Time – Good job!' }
    else if (value > 7 && value <= 8) { status = 'Late'; message = 'Status: Late – Please be on time tomorrow.' }
    else { status = 'Very Late'; message = 'Status: Very Late – Report to your supervisor.' }
    if (status) setResult({ name, timeIn: value, status, message })
  }
  function reset() { setName(''); setTimeIn(''); setResult(null) }
  return <ActivityFrame page="Everyday Logic" number="7" title="Employee attendance checker" description="Classify arrival time with a clear follow-up message."><div className="activity-grid"><Panel title="Record time in"><form onSubmit={checkAttendance} className="form-stack"><label>Employee name<input value={name} onChange={(event) => setName(event.target.value)} placeholder="e.g. Alex Benitez" /></label><label>Time in (decimal hours)<input type="number" min="0" step="0.1" value={timeIn} onChange={(event) => setTimeIn(event.target.value)} placeholder="8.5 = 8:30 AM" /></label><div className="button-row"><button className="primary-button" type="submit">Check attendance</button><button className="secondary-button" type="button" onClick={reset}>Reset</button></div></form></Panel><Panel title="Attendance result" className={result?.error ? 'result error' : result ? 'result success' : 'result empty'}>{result ? result.error ? <p>{result.error}</p> : <dl className="result-list"><div><dt>Employee</dt><dd>{result.name}</dd></div><div><dt>Time in</dt><dd>{result.timeIn}</dd></div><div><dt>Attendance status</dt><dd className="remark">{result.status}</dd></div><div><dt>Follow-up</dt><dd>{result.message}</dd></div></dl> : <p>Check attendance to see the status.</p>}</Panel></div></ActivityFrame>
}

function App() {
  const [activePage, setActivePage] = useState('home')
  const pages = { home: <Home setActivePage={setActivePage} />, activity3: <LoginActivity />, activity4: <GradeActivity />, activity5: <PasswordActivity />, activity6: <BillActivity />, activity7: <AttendanceActivity /> }

  return (
    <><Navbar activePage={activePage} setActivePage={setActivePage} /><div className="content-shell">{pages[activePage]}</div><footer>Built for Practical Activity <span>03—07</span></footer></>
  )
}

export default App
