import PlayerCard from './PlayerCard'

function SquadList ({players, loadEdit, deletePlayer, toggleStartingXI}) { //shows full squad of players 
    const starters = players.filter((player) => player.on_starting_xi)
    const subs = players.filter((player) => !player.on_starting_xi)

    const cardList = (list) => ( //creates list of player cards for either starters or subs
        <div className="row g-3 mb-4">
            {list.map((player) => (
                <div className="col-md-6 col-lg-4" key={player.id}>
                    <PlayerCard
                        player={player}
                        loadEdit={loadEdit}
                        deletePlayer={deletePlayer}
                        toggleStartingXI={toggleStartingXI}
                    />
                </div>
            ))}
        </div>
    )
    return ( //shows the squad list of players section
        <section className="squad-section"> 
            <h2 className="mb-4">Your Squad ({players.length} players)</h2> 
            
            {players.length === 0 ?(
                <p>No players added yet</p>
            
                ) : (
                    <>
                    <h3 className="h5">Starting XI ({starters.length}/11)</h3>
                    {starters.length === 0 ? (
                        <p className="text-muted">No starters picked</p>
                    ) : (
                        cardList(starters)
                    )}

                    <h3 className="h5">Subs list({subs.length}/11)</h3>
                    {subs.length === 0 ? (
                        <p className="text-muted">No subs picked</p>
                    ) : (
                        cardList(subs)
                    )}
                </>
            )}
        </section>
    )
}

export default SquadList