const POSITIONS = ['GK', 'DEF', 'MID', 'FWD']

function FormationSelector ({formations, formation, setFormation, starters, validationRes}){ //pick a formation that validates against the the chosen XI
    const required = formations[formation] //loaded from GET /formations route

    const countPosition = (position) => starters.filter((player) => player.position === position).length //conunts how many starters play in each position
    return(
        <section className="formation-section card shadow-sm mb-4">
            <div className = "card-body" >
                <h2>Formation</h2>

                <div className="row g-3 align-items-center">
                    <div className="col-md-4">
                        <select className="form-select" value = {formation} onChange={(event) => setFormation(event.target.value)}>
                            {Object.keys(formations).map((name) => (
                                <option key={name} value={name}>{name}</option>
                            ))}
                        </select>
                    </div>

                    {/*each position count is displayed as a badge, turns gren when the limit is reached*/}
                    {required && (
                        <div className="col-md-8 d-flex flex-wrap gap-2">
                            {POSITIONS.map((position) => (
                                <span key={position} className={countPosition(position) === required[position] ? 'badge text-bg-success' : 'badge text-bg-secondary'}>
                                    {position}: {countPosition(position)}/{required[position]}
                                </span>
                            ))}
                        </div>
                    )}  
                </div>

                {/*results from Post /liineup/validate */}
                {validationRes && (
                    validationRes.valid ? (
                    <div className="alert alert-success mt-3 mb-0">
                            Valid {validationRes.formation} lineup
                        </div>
                    ) : (
                        <div className="alert alert-warning mt-3 mb-0">
                            <ul className="mb-0">
                                {validationRes.errors.map((message) => (
                                    <li key={message}>{message}</li>
                                ))}
                            </ul>
                        </div>
                    )
                )}
            </div>
        </section>
    )
}
export default FormationSelector