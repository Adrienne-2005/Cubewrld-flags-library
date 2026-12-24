export default function FlagCard({ name, svg }) {
  function downloadSVG() {
    const blob = new Blob([svg], {
      type: 'image/svg+xml;charset=utf-8'
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = url;
    link.download = `${name.toLowerCase().replace(/\s+/g, '-')}.svg`;
    link.click();

    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }
  return (
    <div className="grid md:grid-cols-2 m-5 shadow-md rounded-2xl overflow-hidden">
      <div className="leading-0 rounded-2xl overflow-hidden cursor-pointer" dangerouslySetInnerHTML={{ __html: svg }}/>

      <div className="py-[4%] px-[6%]">
        <h2 className="text-xl font-bold">{name}</h2>
        <p className="text-sm text-stone-600">Country</p>

        <div className="flex flex-row-reverse gap-5">
          <button type="button" onClick={downloadSVG} className=" cursor-pointer">
            <i className="fa-solid fa-download" />
          </button>
          <button>
            <i className="fa-solid fa-code" />
          </button>
        </div>
      </div>
    </div>
  );
}