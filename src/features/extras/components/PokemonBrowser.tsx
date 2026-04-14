import React, { useState, useMemo } from 'react';
import { usePokemonList, usePokemon } from '../hooks/useExtras';
import Loader from '../../../components/common/Loader';
import ErrorMessage from '../../../components/common/ErrorMessage';
import { useDebounce } from '../../../hooks/useDebounce';
import './PokemonBrowser.css';

const PokemonBrowser: React.FC = () => {
  const { data: pokemonList, isLoading, error, refetch } = usePokemonList(151); // First generation
  const [selectedPokemon, setSelectedPokemon] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  const debouncedSearch = useDebounce(searchTerm, 300);

  const { data: pokemonDetails, isLoading: detailsLoading } = usePokemon(selectedPokemon);

  const filteredPokemon = useMemo(() => {
    if (!pokemonList?.results) return [];
    if (!debouncedSearch) return pokemonList.results;

    const term = debouncedSearch.toLowerCase();
    return pokemonList.results.filter((pokemon) =>
      pokemon.name.toLowerCase().includes(term)
    );
  }, [pokemonList, debouncedSearch]);

  const getTypeColor = (type: string): string => {
    const colors: Record<string, string> = {
      normal: '#A8A878',
      fire: '#F08030',
      water: '#6890F0',
      electric: '#F8D030',
      grass: '#78C850',
      ice: '#98D8D8',
      fighting: '#C03028',
      poison: '#A040A0',
      ground: '#E0C068',
      flying: '#A890F0',
      psychic: '#F85888',
      bug: '#A8B820',
      rock: '#B8A038',
      ghost: '#705898',
      dragon: '#7038F8',
      dark: '#705848',
      steel: '#B8B8D0',
      fairy: '#EE99AC',
    };
    return colors[type] || '#68A090';
  };

  if (isLoading) return <Loader fullScreen />;
  if (error) return <ErrorMessage message={error.message} retry={() => refetch()} />;

  return (
    <div className="pokemon-module">
      <div className="module-header">
        <div>
          <h1 className="module-title">🎮 Pokémon Browser</h1>
          <p className="module-subtitle">Explore the first generation of Pokémon</p>
        </div>
      </div>

      <div className="search-bar">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search Pokémon by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        {searchTerm && (
          <button className="clear-button" onClick={() => setSearchTerm('')}>
            ✕
          </button>
        )}
      </div>

      <div className="pokemon-container">
        <div className="pokemon-list">
          {filteredPokemon.map((pokemon, index) => (
            <div
              key={pokemon.name}
              className={`pokemon-card ${selectedPokemon === pokemon.name ? 'selected' : ''}`}
              onClick={() => setSelectedPokemon(pokemon.name)}
            >
              <div className="pokemon-number">#{String(index + 1).padStart(3, '0')}</div>
              <img
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                alt={pokemon.name}
                className="pokemon-sprite"
              />
              <div className="pokemon-name">{pokemon.name}</div>
            </div>
          ))}
        </div>

        {selectedPokemon && (
          <div className="pokemon-details-panel">
            {detailsLoading ? (
              <Loader />
            ) : pokemonDetails ? (
              <div className="pokemon-details">
                <div className="details-header">
                  <img
                    src={pokemonDetails.sprites.other['official-artwork'].front_default}
                    alt={pokemonDetails.name}
                    className="pokemon-artwork"
                  />
                  <div className="details-info">
                    <h2 className="details-name">{pokemonDetails.name}</h2>
                    <div className="pokemon-types">
                      {pokemonDetails.types.map((type) => (
                        <span
                          key={type.type.name}
                          className="type-badge"
                          style={{ backgroundColor: getTypeColor(type.type.name) }}
                        >
                          {type.type.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="details-stats">
                  <div className="stat-row">
                    <span className="stat-label">Height:</span>
                    <span className="stat-value">{pokemonDetails.height / 10} m</span>
                  </div>
                  <div className="stat-row">
                    <span className="stat-label">Weight:</span>
                    <span className="stat-value">{pokemonDetails.weight / 10} kg</span>
                  </div>
                  <div className="stat-row">
                    <span className="stat-label">Base Experience:</span>
                    <span className="stat-value">{pokemonDetails.base_experience}</span>
                  </div>
                </div>

                <div className="abilities-section">
                  <h3>Abilities</h3>
                  <div className="abilities-list">
                    {pokemonDetails.abilities.map((ability) => (
                      <span key={ability.ability.name} className="ability-badge">
                        {ability.ability.name.replace('-', ' ')}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="stats-section">
                  <h3>Base Stats</h3>
                  {pokemonDetails.stats.map((stat) => (
                    <div key={stat.stat.name} className="stat-bar-container">
                      <span className="stat-bar-label">
                        {stat.stat.name.replace('-', ' ')}
                      </span>
                      <div className="stat-bar-wrapper">
                        <div
                          className="stat-bar-fill"
                          style={{
                            width: `${(stat.base_stat / 255) * 100}%`,
                            backgroundColor: stat.base_stat > 100 ? '#10b981' : '#3b82f6',
                          }}
                        />
                        <span className="stat-bar-value">{stat.base_stat}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default PokemonBrowser;