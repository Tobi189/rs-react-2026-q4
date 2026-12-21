import { useEffect } from 'react';
import { useSearchParams, Outlet, Link } from 'react-router';
import CharacterCard from '../components/CharacterCard';
import Pagination from '../components/Pagination';
import { useCharacters } from '../hooks/useCharacters';
import SearchBar from '../components/SearchBar';

export default function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams();

  const pageParam = searchParams.get('page');
  const parsedPage = Number(pageParam);
  const page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const search = searchParams.get('search') ?? '';

  const { characters, loading, error, paginationInfo } = useCharacters(page, search);

  function handlePageChange(newPage: number) {
    const params = new URLSearchParams(searchParams);
    params.set('page', String(newPage));
    setSearchParams(params);
  }

  function handleSearch(value: string) {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set('search', value);
    } else {
      params.delete('search');
    }

    params.set('page', '1');
    setSearchParams(params);
  }

  useEffect(() => {
    if (pageParam !== String(page)) {
      const params = new URLSearchParams(searchParams);
      params.set('page', String(page));
      setSearchParams(params, { replace: true });
    }
  }, [pageParam, page, searchParams, setSearchParams]);

  return (
    <div className="catalog">
      <h1>Character Catalog</h1>

      <SearchBar search={search} onSearch={handleSearch} />

      {paginationInfo && (
        <Pagination page={page} totalPages={paginationInfo.pages} onPageChange={handlePageChange} />
      )}

      <div className="catalog-content">
        <ul className="character-list">
          {characters.map((character) => (
            <li key={character.id}>
              <Link
                className="character-card"
                to={`/character/${character.id}?${searchParams.toString()}`}
              >
                <CharacterCard character={character} />
              </Link>
            </li>
          ))}
        </ul>

        <Outlet />
      </div>

      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
