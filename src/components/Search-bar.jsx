export default function SearchBar({ search, setSearch }) {
  return (
    <>
      <search className="block w-full">
        <form className="w-full" onSubmit={(e) => e.preventDefault()}>
          <input type="search" placeholder="Search flag names" name="" id=""
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="block w-[90%] md:max-w-[75%] lg:max-w-[65%] min-w-0 h-10 box-border border border-slate-800 rounded-sm px-2 py-0 [&::-webkit-search-cancel-button]:bg-slate-700 [&::-webkit-search-cancel-button]:cursor-pointer bg-white" />
        </form>
      </search>
    </>
  )
}