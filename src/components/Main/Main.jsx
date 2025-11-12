import React, { memo, useState } from 'react'
import { assets } from '../../assets/assets'
import './Main.css'
import useGemini from '../../config/useGemini'
import { marked } from 'marked'


const Main = memo(() => {


  const { generateContent, loading, error, response, history } = useGemini();

  const [input, setInput] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      await generateContent(input);
      setInput('');
    } catch (err) {
      console.error('生成内容失败:', err);
    }
  };

  return (
    <div className='main'>
      <div className="nav">
        <p>Gemini</p>
        <img src={assets.user_icon} />
      </div>
      <div className="main-container">
        {!history ? <>
          <div className="greet">
            <p><span>Hello,Dev.</span></p>
            <p>How can I help you today?</p>
          </div>
          <div className="cards">
            <div className='card'>
              <p>Suggest beautiful places to see on an upcoming road trip</p>
              <img src={assets.compass_icon} />
            </div>
            <div className='card'>
              <p>Suggest beautiful places to see on an upcoming road trip</p>
              <img src={assets.bulb_icon} />
            </div>
            <div className='card'>
              <p>Suggest beautiful places to see on an upcoming road trip</p>
              <img src={assets.message_icon} />
            </div>
            <div className='card'>
              <p>Suggest beautiful places to see on an upcoming road trip</p>
              <img src={assets.code_icon} />
            </div>
          </div>
        </> :
          <>
            <div className="result">
              <div className="result-title">
                <img src={assets.user_icon} alt='' />
                <span>{history}</span>
              </div>
              <div className="result-data">
                <img src={assets.gemini_icon} alt='' />
                {
                  loading ? (
                    <div className="loading">
                      <div className="loader"></div>
                      <p>生成中...</p>
                    </div>
                  ) : <p dangerouslySetInnerHTML={{ __html: marked(response) }}></p>
                }
              </div>
            </div>
          </>}
        <div className="main-bottom">
          <div className="search-box">
            <input value={input} onChange={(e) => setInput(e.target.value)} className='search-box' />
            <div className='icon'>
              <img src={assets.gallery_icon} alt='' />
              <img src={assets.mic_icon} alt='' />
              <img onClick={(e) => handleSubmit(e)} src={assets.send_icon} alt='' />
            </div>
          </div>
          <div className="bottom-info">
            <p>
              Gemini may display inaccurate info, including about people, so double-check its responses. Your privacy and Gemini Apps
            </p>
          </div>
        </div>
      </div>
    </div>
  )
})

export default Main