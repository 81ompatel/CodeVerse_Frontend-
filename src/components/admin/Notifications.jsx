import { useState } from "react";
import axios from "axios";

const Notifications = () => {
  const [form, setForm] = useState({
    user: "",
    userEmail: "",
    title: "",
    message: "",
    type: "email"
  });

  const sendNotification = async () => {
    try {
      await axios.post("/notifications", form);
      alert("Notification Sent");
    } catch (err) {
      console.log(err);
      alert("Error sending notification");
    }
  };

  return (
    <div>
      <h2>Send Notification</h2>

      <input placeholder="User ID"
        onChange={(e)=>setForm({...form,user:e.target.value})}/>

      <input placeholder="User Email"
        onChange={(e)=>setForm({...form,userEmail:e.target.value})}/>

      <input placeholder="Title"
        onChange={(e)=>setForm({...form,title:e.target.value})}/>

      <input placeholder="Message"
        onChange={(e)=>setForm({...form,message:e.target.value})}/>

      <button onClick={sendNotification}>Send</button>
    </div>
  );
};

export default Notifications;