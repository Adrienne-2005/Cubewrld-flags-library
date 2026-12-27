export default function SearchBar({ search, setSearch }) {
  return (
    <>
      <search className="">
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="search" placeholder="Search flag names" name="" id=""
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="clamp-[w,50,180,sm,2xl] border border-gray-400 rounded-md p-2 [&::-webkit-search-cancel-button]:bg-gray-700 [&::-webkit-search-cancel-button]:cursor-pointer" />
        </form>
      </search>
    </>
  )
}