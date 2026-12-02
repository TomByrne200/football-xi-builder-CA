import PlayerCard from './PlayerCard'

function SquadList ({players, loadEdit, deletePlayer}) { //shows full squad of players 
    return (
        <section className="squad-section">
            <h2 className="mb-4">Your Squad ({players.length} players)</h2> 
            
            {players.length === 0 ?(
                <p>No players added yet</p>
            
                ) : (
                <div className="row g-3">
                    {players.map((player) => (
                    <div className="col-md-6 col-lg-4" key={player.id}>
                        <PlayerCard player={player} loadEdit={loadEdit} deletePlayer={deletePlayer} />
                    </div>
                ))}
                </div>
                )}
        </section>
    )
}

export default SquadList