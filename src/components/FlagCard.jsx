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

    setTimeout(function() {
        URL.revokeObjectURL(url);
    }, 1000);
}
    return (
        <article className="flag-card">
            <div
                className="flag-image"
                dangerouslySetInnerHTML={{ __html: svg }}
            />
            {/* <button type="button" onClick={downloadSVG}>
                Download SVG
            </button>
            <h2>{name}</h2> */}
        </article>
    );
}