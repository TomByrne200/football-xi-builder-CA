
function PlayerForm ({ //Form used to add a player and edit an existing one
    editPlayerId,
    playerName,
    setPlayerName,
    playerNumber,
    setPlayerNumber,
    position,
    setPosition,
    savePlayer,
    cancelEdit

}) { 
    return(
        <section className="player-form-selection card shadow-sm">
            <div className="card-body">
                <h2>
                    {editPlayerId !== null ? 'Edit Player' : 'Add a player'}
                </h2>
                
                <form onSubmit={savePlayer}>
                    <div className="row g-3">
                        <div className="col-md-4">
                            <label className="form-label">
                                Player name
                            </label>
                            <input
                                className="form-control"
                                type = "text"
                                placeholder = "Player name"
                                value = {playerName}
                                onChange = {(event) => setPlayerName(event.target.value)}
                                minLength="2"
                                maxLength="50"
                                required
                            />
                        </div>
                        
                        <div className="col-md-2">
                            <label className="form-label">Jersey number</label>
                            <input 
                                className = "form-control"
                                type = "number"
                                placeholder = "Number"
                                value = {playerNumber}
                                onChange = {(event) => setPlayerNumber(event.target.value)}
                                min="1"
                                max="99"
                                required
                            />
                            </div>
                            
                            <div className="col-md-3">
                                <label className="form-label">Position</label>
                                <select 
                                    className="form-select" 
                                    value={position} 
                                    onChange={(event) => setPosition(event.target.value)}
                                >
                                    <option value="GK">Goalkeeper</option>
                                    <option value="DEF">Defender</option>
                                    <option value="MID">Midfielder</option>
                                    <option value="FWD">Forward</option>
                                </select>
                            </div>
                            
                            <div className="col-md-3 d-flex align-items-end gap-2">
                                <button className="btn btn-success" type="submit">
                                    {editPlayerId !== null ? 'Update Player' : 'Add Player'}
                                </button>
                                
                                {editPlayerId !== null && (
                                <button className="btn btn-outline-secondary" type="button" onClick={cancelEdit}>
                                    Cancel
                                </button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </section>
    )
}
export default PlayerForm
