import React from 'react'
import { useNavigate } from 'react-router-dom'

const LandingPage: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="landing-page">
      <div className="landing-page-inner">
        <h1>Welcome to Exoglobe India Pvt. Ltd.</h1>
        <div className="welcome-line">We’re delighted to have you visit us! Discover the purity and tradition of Indian agriculture, directly from our farms to your table.</div>
        <p>Thank you for reaching out. We received your message and will get back to you shortly.</p>
        <button
          onClick={() => navigate('/home')}
          className="btn primary"
        >
          Go to Home
        </button>
      </div>
    </div>
  )
}

export default LandingPage
