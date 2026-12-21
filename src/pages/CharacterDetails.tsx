import { Link, useParams, useSearchParams } from 'react-router';
import { useCharacter } from '../hooks/useCharacter';

export default function CharacterDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const { character, loading, error } = useCharacter(id ?? '');

  return (
    <aside className="character-details">
      <Link className="close-button" to={`/?${searchParams.toString()}`}>
        Close ✕
      </Link>
      {loading && <p>Loading character...</p>}

      {error && <p role="alert">{error}</p>}

      {character && (
        <>
          <h2>{character.name}</h2>
          <img src={character.image} alt={character.name} />
          <p>Species: {character.species}</p>
          <p>Status: {character.status}</p>
          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Location: {character.location.name}</p>
          <p>Episodes: {character.episode.length}</p>
        </>
      )}
    </aside>
  );
}
