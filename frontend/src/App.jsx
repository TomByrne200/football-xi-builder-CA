import {useEffect, useState} from 'react'
import axios from 'axios'
import './App.css'

function App(){
  const [players,setPlayers] = useState([])
  const [playerName, setPlayerName] = useState('')
  const [playerNumber, setPlayerNumber] = useState('')
  const [position, setPosition] = useState('GK') //GK is default position 
  const [error, setError] = useState('')
  const [editPlayerId, setEditPlayerId] = useState(null)

  const API_URL = 'http://127.0.0.1:8000'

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
      setError('Could not add player. Check entered details')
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


  return (
    <div className="app-header">
      <header>
        <h1>Football XI Builder</h1>
        <p>Please choose your starting XI</p>
      </header>
      <main className = "main-content">

      

      <section className="player-form-selection">
        <h2>{editPlayerId !== null ? 'Edit Player' : 'Add a player'}</h2>

        <form onSubmit={savePlayer}>

          <input
            type = "text"
            placeholder = "Player name"
            value = {playerName}
            onChange = {(event) => setPlayerName(event.target.value)}
            minLength="2"
            maxLength="50"
            required
          />
          
          <input 
            type = "number"
            placeholder = "jersey number"
            value = {playerNumber}
            onChange = {(event) => setPlayerNumber(event.target.value)}
            min="1"
            max="99"
            required
          />

          <select value={position} onChange={(event) => setPosition(event.target.value)}>
            <option value="GK">Goalkeeper</option>
            <option value="DEF">Defender</option>
            <option value="MID">Midfielder</option>
            <option value="FWD">Forward</option>
          </select>
          
          <button type="submit">
            {editPlayerId !== null ? 'Update Player' : 'Add Player'}
          </button>

          {editPlayerId !== null && (
            <button type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </form>
      </section>

      {error && <p className="error-message">{error}</p>}

      <section className="squad-section">
        <h2>Your Squad ({players.length} players)</h2>

        {players.length === 0?(
          <p>No players added yet</p>
        ):(
          <div className="player-list">
            {players.map((player) => (
              <div className="player-card" key={player.id}>
                <div className="player-number">
                  {player.player_number}
                </div>

                <div className="player-details">
                  <h3>{player.player_name}</h3>
                  <p>{player.position}</p>
                  <p>
                    {player.on_starting_xi ? 'Starting XI'
                    : 'Substitute'}
                  </p>
                </div>

                <button className="edit-button" onClick={() => loadEdit(player)}>
                  Edit
                </button>
                <button className="edit-button" onClick={() => deletePlayer(player.id)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
      </main>
    </div>
  )}

export default App
