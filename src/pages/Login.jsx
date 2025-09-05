import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const [f, setF] = useState({ email:"", password:"" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const on = e => setF(s => ({ ...s, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setErr("");
    try { setBusy(true); await signInWithEmailAndPassword(auth, f.email, f.password); nav("/", { replace:true }); }
    catch { setErr("Invalid email or password."); } // per brief
    finally { setBusy(false); }
  };

  return (
    <div className="card">
      <h2>Login</h2>
      {err && <div className="alert">{err}</div>}
      <form onSubmit={submit} className="form">
        <input name="email" type="email" placeholder="Email" value={f.email} onChange={on}/>
        <input name="password" type="password" placeholder="Password" value={f.password} onChange={on}/>
        <button className="btn" disabled={busy}>{busy ? "Logging in…" : "Login"}</button>
      </form>
      <p className="muted">New here? <Link to="/signup">Sign up</Link></p>
    </div>
  );
}
