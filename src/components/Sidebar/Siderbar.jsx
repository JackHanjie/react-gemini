import React, { memo, useState } from 'react'
import { assets } from '../../assets/assets'
import './Siderbar.css'

const Siderbar = memo(() => {

  const [extended, setExtened] = useState(false)



  return (
    <div className="sidebar">
      <div className="top">
        <img onClick={() => setExtened(!extended)} src={assets.menu_icon} alt="" className="menu" />
        <div className="new-chat">
          <img src={assets.plus_icon} alt="" className="icon" />
          {extended && <p>New Chat</p>}
        </div>
        <div className="recent">
          {extended && <>
            <p className='recent-title'>Recent</p>
            <div className="recent-enrty">
              <img src={assets.message_icon} alt="" className="icon" />
              <p>Try Gemini 1.5</p>
            </div>
          </>}
        </div>
      </div>
      <div className="bottom">
        <div className='bottom-items' style={extended ? {}:{justifyContent:'center'}}>
          <img src={assets.history_icon} alt="" className="icon" />
          {extended && <p>History</p>}
        </div>
        <div className='bottom-items settings-entry' style={extended ? {}:{justifyContent:'center'}}>
          <img src={assets.setting_icon} alt="" className="icon" />
          {extended && <p>Settings</p>}
        </div>
        <div className='bottom-items help-entry' style={extended ? {}:{justifyContent:'center'}}>
          <img src={assets.question_icon} alt="" className="icon" />
          {extended && <p>Help &amp; FAQ</p>}
        </div>
      </div>
    </div>
  )
})

export default Siderbar