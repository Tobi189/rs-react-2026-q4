type SearchBarProps = {
  search: string;
  onSearch: (value: string) => void;
};

export default function SearchBar({ search, onSearch }: SearchBarProps) {
  return (
    <search>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const formData = new FormData(event.currentTarget);
          const value = formData.get('search');

          if (typeof value === 'string') {
            onSearch(value.trim());
          }
        }}
      >
        <input
          key={search}
          type="search"
          name="search"
          aria-label="Search characters"
          placeholder="Search characters..."
          defaultValue={search}
        />
        <button type="submit">Search</button>
      </form>
    </search>
  );
}
