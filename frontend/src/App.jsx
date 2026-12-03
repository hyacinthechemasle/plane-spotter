import { useState, useEffect } from 'react'
import { Route, Routes } from 'react-router'
import {initialSightings} from "./data/mockSightings"
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from "./components/NavBar"
import SightingCard from "./components/SightingCard"
import AddSighting from "./pages/AddSighting"
import Home from "./pages/Home"
import Login from "./pages/Login"
import Profile from "./pages/Profile"
import { createSighting, getSightings} from "./services/sightingsApi"


function App() {
  const [count, setCount] = useState(0)

  const [sightings, setSightings] = useState(initialSightings);
  const[loading, setIsLoading] = useState(true)
  const[loadError, setLoadError] = useState("")

  useEffect(() => {
    async function loadSightings(){
    try{
      setLoadError("");
      const data = await getSightings();
      setSightings(data);
    }catch(error){
      setLoadError(error.message);
    }finally{
      setIsLoading(false);
    }
  }
  loadSightings();
 }, [])




  async function addSighting(sightingData){
    const apiPayload = {
      registration: sightingData.registration,
      aircraft_type: sightingData.aircraftType,
      aircraft_photo: sightingData.aircraft_photo,
      airport: sightingData.airport,
      spotter: sightingData.spotter,
      notes: sightingData.notes,
      time_sighted: sightingData.sightedAt,
    };
    
    const newSighting = await createSighting(apiPayload)    
    setSightings( (currentSightings) => ([
       newSighting,
       ...currentSightings
    ]));
    return newSighting
  }

  return (
    <>
     <Navbar />
        <Routes>
          <Route path="/" element={<Home sightings={sightings} isLoading={loading} error={loadError} />} />
          <Route path="/login" element={<Login />} />
          <Route path="/add" element={ <AddSighting onAddSighting={addSighting} />} />
          <Route path="/profile" element={ <Profile />} />
        </Routes>

         <button className="slice"
                  onClick={() => { setSightings([]);}}> Clear Feed </button>
    </>
  );
}

export default App;

