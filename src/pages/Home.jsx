import { useAuth } from "../contexts/AuthContext";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

export default function Home() {
  const { user } = useAuth();
  const [p, setP] = useState(null);

  useEffect(() => {
    const load = async () => {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) setP(snap.data());
    };
    if (user) load();
  }, [user]);

  return (
    <div className="card">
      <h2>Home</h2>
      {p ? <p>Welcome {p.firstName} {p.lastName} — {p.email}</p> : <p>Loading profile…</p>}
    </div>
  );
}
