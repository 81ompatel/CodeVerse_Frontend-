import { useEffect, useState } from "react";
import axios from "axios";

const ParticipantNotifications = () => {
  const [notifications, setNotifications] = useState([]);
  const userId = localStorage.getItem("userId");

  useEffect(() => {
    axios.get(`/notifications/user/${userId}`)
      .then(res => setNotifications(res.data.data));
  }, []);

  return (
    <div>
      <h2>My Notifications</h2>
      {notifications.map(n => (
        <div key={n._id}>
          <p>{n.title}</p>
          <p>{n.message}</p>
        </div>
      ))}
    </div>
  );
};

export default ParticipantNotifications;