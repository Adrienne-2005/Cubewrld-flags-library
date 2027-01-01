import { Search } from 'lucide-react';

export default function SearchBar({ search, setSearch }) {
  return (
    <search className="block w-full">
      <form
        className="relative w-full md:max-w-[75%] lg:max-w-[65%]"
        onSubmit={(e) => e.preventDefault()}
      >
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-500 pointer-events-none" aria-hidden="true"/>
        <input
          type="search" maxLength={100} placeholder="Search flag names" aria-label="Search flag names" value={search} onChange={(e) => setSearch(e.target.value)}
          className="block w-full min-w-0 h-10 box-border rounded-lg border border-slate-200 bg-slate-100 pl-9 pr-3 text-slate-700 outline-none hover:bg-slate-200/60 focus:bg-white focus:border-slate-400 focus:ring-2 focus:ring-slate-200 transition-[background-color,border-color,box-shadow] duration-200 motion-reduce:transition-none [&::-webkit-search-cancel-button]:cursor-pointer"
        />
      </form>
    </search>
  )
}