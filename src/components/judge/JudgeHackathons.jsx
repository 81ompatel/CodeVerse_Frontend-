import { useEffect, useState } from "react";
import axios from "axios";

const JudgeHackathons = () => {
  const [hackathons, setHackathons] = useState([]);
  const judgeId = localStorage.getItem("userId");

  useEffect(() => {
    axios.get(`/hackathons/judge/${judgeId}`)
      .then(res => setHackathons(res.data.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Assigned Hackathons</h2>

      {hackathons.map(h => (
        <div key={h._id} style={{border:"1px solid #ccc", margin:"10px", padding:"10px"}}>
          <h3>{h.title}</h3>
          <p>{h.description}</p>
          <p>Start Date: {h.startDate}</p>
          <p>End Date: {h.endDate}</p>
        </div>
      ))}
    </div>
  );
};

export default JudgeHackathons;