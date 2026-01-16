import { useEffect, useState } from "react";
import api from "../api";

export default function Gigs() {
  const [gigs, setGigs] = useState([]);

  useEffect(() => {
    api.get("/gigs").then(res => setGigs(res.data));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Available Gigs</h2>

      {gigs.map(gig => (
        <div key={gig._id} className="border p-4 mb-2">
          <h3 className="font-bold">{gig.title}</h3>
          <p>{gig.description}</p>
          <p>₹ {gig.budget}</p>
        </div>
      ))}
    </div>
  );
}
