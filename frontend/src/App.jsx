import {useEffect, useState} from 'react'
import axios from 'axios'
import './App.css'
import SquadList from './components/SquadList'
import PlayerForm from './components/PlayerForm'
import FormSelector from './components/FormationSelector'
import FormationSelector from './components/FormationSelector'

function App(){
  const [players,setPlayers] = useState([])
  const [playerName, setPlayerName] = useState('')
  const [playerNumber, setPlayerNumber] = useState('')
  const [position, setPosition] = useState('GK') //GK is default position 
  const [error, setError] = useState('')
  const [editPlayerId, setEditPlayerId] = useState(null)
  const [formations, setFormations] = useState({}) //loaded from GET /formations)
  const [formation, setFormation] = useState('4-3-3')
  const [validationRes, setValidationRes] = useState(null) //result from POST /lineup/ validate

  const API_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'

  //retrieve players from backend
  const fetchPlayers = async () => {
    try{
      const response = await axios.get(`${API_URL}/players`)
      setPlayers(response.data)
      setError('')
    } catch (error) {
      console.error('Error fetching players:', error)
      setError('Could not connect to the server. Check the backend')
    }
  }

  //Load players onto page
  useEffect(()=> {fetchPlayers()}, [])  

  //loads exisitng player details into the deiting form
  const loadEdit = (player) => {
    setEditPlayerId(player.id)
    setPlayerName(player.player_name)
    setPlayerNumber(String(player.player_number))
    setPosition(player.position)
    setError('')
  }

  //add new or update existing player
  const savePlayer = async (event) => {
    event.preventDefault()
    
    if (!playerName.trim() || !playerNumber) {
      setError('Please enter a player name and jersey number')
      return
    }
    
    try{
      const playerData = {
        player_name: playerName.trim(),
        player_number: Number(playerNumber),
        position: position 
      }
      if (editPlayerId !== null) {
        await axios.put(`${API_URL}/players/${editPlayerId}`, playerData)
      } else {
        await axios.post(`${API_URL}/players`, playerData) //create new player
      }
      
      //clear the player form
      setPlayerName('')
      setPlayerNumber('')
      setPosition('GK')
      setEditPlayerId(null)
      setError('')
      
      //refresh player list
      await fetchPlayers()
    } catch (error) {
      console.error('Error adding player:', error)
      const detail = error.response?.data?.detail
      setError(typeof detail === 'string' ? detail: 'could not add player. check details')
    }
  }

  //cancel and clear edit form
  const cancelEdit = () => {
    setEditPlayerId(null)
    setPlayerName('')
    setPlayerNumber('')
    setPosition('GK')
    setError('')
  }


  //delete a player
  const deletePlayer = async (id) => {
    try{
      await axios.delete(`${API_URL}/players/${id}`)
      fetchPlayers()
    } catch (error){
      console.error('Error deleting player:', error)
      setError('Could not delete player')
    }
  }

  //move player to starting XI
  const toggleStartingXI = async (player) => {
    try{
      await axios.patch(`${API_URL}/players/${player.id}/starting-xi`, {
        on_starting_xi: !player.on_starting_xi //move starter to the banch or vice versa
      })
      await fetchPlayers()
    } catch (error){
      console.error('Error updating starting XI:', error)
      const detail = error.response?.data?.detail
      setError(typeof detail === 'string' ? detail : 'Could not update the starting XI')
    }
  }

  const fetchFormations = async () => { //load formations from the backend
    try{
      const response = await axios.get(`${API_URL}/formations`)
      setFormations(response.data)
    } catch (error){
      console.error('Error getting formations:' ,error)
    }
  }

  const validateLineup = async () => {
    try{
      const response = await axios.post(`${API_URL}/lineup/validate`, {formation: formation })
      setValidationRes(response.data)
    } catch(error){
      console.error('Error validating lineup:', error)
      setValidationRes(null)

    }
  }
  useEffect(() => {fetchFormations()}, []) // load formations once only 
  useEffect(() => {validateLineup()}, [players, formation]) // check lineup if a change is made

  const starters = players.filter((player) => player.on_starting_xi)



  return (
    <div>
      <header className="app-header">
        <h1>Football XI Builder</h1>
        <p>Please choose your starting XI</p>
      </header>
      <main className = "main-content">

        <PlayerForm
          editPlayerId={editPlayerId}
          playerName={playerName}
          setPlayerName={setPlayerName}
          playerNumber={playerNumber}
          setPlayerNumber={setPlayerNumber}
          position={position}
          setPosition={setPosition}
          savePlayer={savePlayer}
          cancelEdit={cancelEdit}
        />
        
        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}

        <FormationSelector
          formation = {formation}
          formations = {formations}
          setFormation = {setFormation}
          starters = {starters}
          validationRes={validationRes}
        />
        
        <SquadList 
          players={players} 
          loadEdit={loadEdit} 
          deletePlayer={deletePlayer}
          toggleStartingXI={toggleStartingXI} />
      </main>
    </div>
  )
}
export default App
