function App () {
 
    const pokemon = 
    [
        {id: 4, name: 'Charmander', type: 'fire', base_experience: 62},
        {id: 7, name: 'Squirtle', type: 'water', base_experience: 63},
        {id: 11, name: 'Metapod', type: 'bug', base_experience: 72},
        {id: 12, name: 'Butterfree', type: 'flying', base_experience: 178},
        {id: 25, name: 'Pikachu', type: 'electric', base_experience: 112},
        {id: 39, name: 'Jigglypuff', type: 'normal', base_experience: 95},
        {id: 94, name: 'Gengar', type: 'poison', base_experience: 225},
        {id: 133, name: 'Eevee', type: 'normal', base_experience: 65}
    ];
                    
    return (
        <div>
            <h1>Pokedex</h1>
                <div className="pokedex">
                {pokemon.map((pokecard) => <Pokecard key={pokecard.id} name={pokecard.name} type={pokecard.type} base_experience={pokecard.base_experience} id={pokecard.id}/>)} 
                </div>
        </div>
    )
}

ReactDOM.render(<App />, document.getElementById("root"));

//We should be rendering here the pokecards, multiple pokecards to ultimately render the pokedex. However, we're using Pokedex.js to store the data. 