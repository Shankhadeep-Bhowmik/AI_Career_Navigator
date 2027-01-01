import {useState, useEffect} from 'react'
import "./Notification.css"
import LeftNavBar from "./LeftNavBar.jsx"
const initialMessages = [
  {
    id: 1,
    title: "Resume Uploaded",
    message: "Your resume is ready for career matching.",
    time: "Just now", // String instead of new Date() object!
    isRead: false,
  },
  {
    id: 2,
    title: "Roadmap Ready",
    message: "Start your Frontend Developer learning path today.",
    time: "2 hours ago",
    isRead: false,
  },
  {
    id: 3,
    title: "Profile Tip",
    message: "Complete your profile details to improve career suggestions.",
    time: "1 day ago",
    isRead: false,
  },
];

const Notification = () => {
  // const [count, setCount] = useState(0);
  
const [messages, setMessages] = useState(initialMessages);
const unreadCount = messages.filter((msg) => !msg.isRead).length;

function handleMarkAsRead(id){
  const updated = messages.map((msg) => {
   return msg.id === id ? {...msg, isRead:true} : msg
  })
  setMessages(updated);
}

function handleMarkAllRead(){
  setMessages(messages.map(msg => ({...msg, isRead:true})))
}

function handleClearAll(){
  setMessages([]);
}
  return (
    <div className='notificationContainer'>
      <LeftNavBar/>
      <div className="notificationContent">
        <h2 className='title'>Notification</h2>
        <p className='subTitle'>Stay updated with your career progress and alerts.</p>
        <div className="controls">
          <p className="count">{unreadCount} Unread</p>
          
          <button className='markAsBtn'
          type='button'
          onClick={handleMarkAllRead}
          disabled={unreadCount === 0}
          >Mark all as read</button>

          <button
          className='clearAllBtn'
          type='button'
          onClick={handleClearAll}
          disabled={unreadCount===0}
          >Clear All</button>
        </div>

        <div className="notificationGround">
          {
            messages.length > 0 ? (
              messages.map(msg => (
                <div
                key={msg.id}
                className={`eachMessage ${msg.isRead ? "read" : "unread"}`}
                >
                  <div className="messageText">
                    <p className='messageTitle'>{msg.title}</p>
                    <p className='onlyMessage'>{msg.message}</p>
                    <p className='dateTime'>{msg.time}</p>
                  </div>
                  {
                    !msg.isRead && (
                      <button
                      type='button'
                      className='markAsBtn'
                      onClick={() => handleMarkAsRead(msg.id)}
                      >Mark as read</button>
                    )
                  }
                </div>
              ))
            ):(
              <p className="emptyNotification">No new notifications.</p>
            )
          }
        </div>
      </div>
    </div>
  )
}

export default Notification
