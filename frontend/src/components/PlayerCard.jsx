import {useState} from 'react'

function PlayerCard ({player, loadEdit, deletePlayer, toggleStartingXI}) { //one player from the squad list
    const [confirmDelete, setConfirmDelete] = useState(false) //confirm delete state while prompt is showing 
    return(
        <div className="player-card h-100">
            <div className="player-number">
                {player.player_number}
            </div>
            
            <div className="player-details">
                <h3>{player.player_name}</h3>
                <p>{player.position}</p>
                <p>
                    {player.on_starting_xi ? 'Starting XI': 'Substitute'}
                </p>
            </div>
            {confirmDelete ? (
                <div className="d-flex flex-column gap-1">
                    <span className="small text-danger">Are you sure?</span>
                    <div className="d-flex gap-1">
                        <button className = "btn btn-danger btn-sm" onClick={() => deletePlayer(player.id)}>Yes</button>
                        <button className ="btn btn-outline-secondary btn-sm" onClick={() => setConfirmDelete(false)}>No</button>
                    </div>
                </div>
            ) : (
                <div className="d-flex flex-wrap gap-1">
                    <button className={player.on_starting_xi ? 'btn btn-outline-secondary btn-sm' : 'btn btn-success btn-sm'} onClick={() => toggleStartingXI(player)}>
                        {player.on_starting_xi ? 'Sub' : 'Starter'}
                    </button>
                    <button className="btn btn-outline-primary btn-sm" onClick={() => loadEdit(player)}>Edit</button>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => setConfirmDelete(player.id)}>Delete</button>
                </div>
            )}
        </div>
    )
}


export default PlayerCard