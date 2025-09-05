import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { Link, useNavigate } from "react-router-dom";

export default function Signup() {
  const nav = useNavigate();
  const [f, setF] = useState({ firstName:"", lastName:"", email:"", password:"", confirm:"" });
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const on = e => setF(s => ({ ...s, [e.target.name]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setErr("");
    if (!f.firstName.trim() || !f.lastName.trim()) return setErr("Enter first & last name.");
    if (f.password !== f.confirm) return setErr("Passwords do not match.");
    try {
      setBusy(true);
      const cred = await createUserWithEmailAndPassword(auth, f.email, f.password);
      await updateProfile(cred.user, { displayName: `${f.firstName} ${f.lastName}` });
      await setDoc(doc(db, "users", cred.user.uid), {
        uid: cred.user.uid, firstName: f.firstName.trim(), lastName: f.lastName.trim(),
        email: f.email.toLowerCase(), createdAt: serverTimestamp(),
      });
      nav("/login", { replace: true }); // redirect to Login after successful signup
    } catch (e2) { setErr(e2.message || "Failed to sign up."); }
    finally { setBusy(false); }
  };

  return (
    <div className="card">
      <h2>Create an account</h2>
      {err && <div className="alert">{err}</div>}
      <form onSubmit={submit} className="form">
        <input name="firstName" placeholder="First name" value={f.firstName} onChange={on}/>
        <input name="lastName"  placeholder="Last name"  value={f.lastName}  onChange={on}/>
        <input name="email" type="email" placeholder="Email" value={f.email} onChange={on}/>
        <input name="password" type="password" placeholder="Password" value={f.password} onChange={on}/>
        <input name="confirm"  type="password" placeholder="Confirm password" value={f.confirm} onChange={on}/>
        <button className="btn" disabled={busy}>{busy ? "Creating…" : "Sign Up"}</button>
      </form>
      <p className="muted">Already have an account? <Link to="/login">Log in</Link></p>
    </div>
  );
}
