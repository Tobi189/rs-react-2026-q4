import { useEffect } from 'react';
import { useSearchParams } from 'react-router';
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
    <div>
      <h1>Character Catalog</h1>
      <SearchBar search={search} onSearch={handleSearch} />

      {paginationInfo && (
        <Pagination page={page} totalPages={paginationInfo.pages} onPageChange={handlePageChange} />
      )}

      <ul>
        {characters.map((character) => (
          <li key={character.id}>
            <CharacterCard character={character} />
          </li>
        ))}
      </ul>

      {loading && <p>Loading...</p>}
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
