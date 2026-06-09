//Pokecard : Shows a single Pokemon, with their name, image, and type. 

function Pokecard ({id, name, type, base_experience}) {
    return (
        <div className="card">
            <h1>
                {name}
            </h1>
                <p><img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`} alt={name}/></p>
                <p>Type: {type}</p> 
                <p>EXP: {base_experience}</p>
        </div>
    )
}