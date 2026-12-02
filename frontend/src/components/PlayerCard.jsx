function PlayerCard ({player, loadEdit, deletePlayer}) { //one player from the squad list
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

            <button className="btn btn-outline-primary btn-sm" onClick={() => loadEdit(player)}>
                Edit
            </button>

            <button className="btn btn-outline-primary btn-sm" onClick={() => deletePlayer(player.id)}>
                Delete
            </button>
        </div>
    )
}
export default PlayerCard