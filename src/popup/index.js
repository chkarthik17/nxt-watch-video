import {useState} from 'react'
import 'reactjs-popup/dist/index.css'
import {FaTimes} from 'react-icons/fa'

const AutoPopup = () => {
  const [showPopup, setShowPopup] = useState(true)

  return (
    <div style={{padding: '0px'}}>
      {/* Embedded Popup Section   data-testid="banner" */}
      {showPopup && (
        <div
          style={{
            position: 'relative',
            padding: '30px',
            backgroundImage: `url('https://assets.ccbp.in/frontend/react-js/nxt-watch-banner-bg.png')`,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            marginBottom: '20px',
            backgroundSize: 'cover',
            width: '84vw',
          }}
        >
          <button type="button" data-testid="close">
            <FaTimes
              onClick={() => setShowPopup(false)}
              style={{
                position: 'absolute',
                top: '15px',
                right: '15px',
                cursor: 'pointer',
                fontSize: '18px',
                color: '#555',
              }}
            />
          </button>
          <img
            height={35}
            src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
            alt="nxt watch logo"
          />
          <p style={{marginTop: '15px'}}>
            Buy Nxt Watch Premium prepaid plans with <br /> UPI
          </p>

          <button
            type="button"
            style={{
              padding: '10px',
              backgroundColor: 'transparent',
              border: '1px solid #000000',
            }}
          >
            GET IT NOW
          </button>
        </div>
      )}
    </div>
  )
}

export default AutoPopup
