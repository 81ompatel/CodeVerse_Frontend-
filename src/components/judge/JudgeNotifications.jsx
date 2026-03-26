import { useEffect, useState } from "react";
import axios from "axios";

const JudgeNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    axios.get(`/notifications/user/${userId}`)
      .then(res => setNotifications(res.data.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Judge Notifications</h2>

      {notifications.map(n => (
        <div key={n._id} style={{border:"1px solid gray", padding:"10px", margin:"10px"}}>
          <h3>{n.title}</h3>
          <p>{n.message}</p>
          <p>Type: {n.type}</p>
        </div>
      ))}
    </div>
  );
};

export default JudgeNotifications;