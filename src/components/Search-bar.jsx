export default function SearchBar({ search, setSearch }) {
  return (
    <>
      <div className="">
        <form onSubmit={(e) => e.preventDefault()}>
          <input type="text" placeholder="Search flag names" name="" id=""
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="clamp-[w,50,180,sm,2xl] border border-gray-400 rounded-md p-2" />
        </form>
      </div>
    </>
  )
}