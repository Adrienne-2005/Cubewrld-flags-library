import { Search } from 'lucide-react';

export default function SearchBar({ search, setSearch }) {
  return (
    <search className="block w-full">
      <form
        className="w-full md:max-w-[75%] lg:max-w-[65%]"
        onSubmit={(e) => e.preventDefault()}
      >
        <label className="input w-full h-10 gap-2 border-base-300 bg-base-200 shadow-none hover:bg-base-300/60 focus-within:bg-base-100 focus-within:border-slate-400 focus-within:outline-none focus-within:ring-2 focus-within:ring-base-300 transition-colors motion-reduce:transition-none">
          <Search className="size-4 shrink-0 text-slate-500" aria-hidden="true" />
          <input type="search" maxLength={100} placeholder="Search flag names" aria-label="Search flag names" value={search} onChange={e => setSearch(e.target.value)}
            className="min-w-0 [&::-webkit-search-cancel-button]:cursor-pointer" />
        </label>
      </form>
    </search>
  )
}