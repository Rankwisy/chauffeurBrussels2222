import React from 'react'
import App from './App.jsx'
import LocationBusPage from './LocationBusPage.jsx'

const Router = () => {
  const path = window.location.pathname

  // Simple routing based on pathname
  switch (path) {
    case '/location-bus-et-minibus':
    case '/location-bus-et-minibus/':
      return <LocationBusPage />
    default:
      return <App />
  }
}

export default Router

