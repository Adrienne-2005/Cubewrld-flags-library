export default function Header() {
  return (
    <header className="bg-linear-to-b from-[#162032] to-slate-800">
      <div className="grid lg:grid-cols-2 px-[4%] md:px-[10%] py-20 text-white">
        <hgroup className="space-y-7">
          <h1 className="text-5xl font-medium">Browse flags</h1>
          <p className="leading-relaxed indent-10 text-slate-400">There are 193 countries which are members of the United Nations. In addition to these countries, the UN also recognises two further ‘observer’ states – the Vatican City and the State of Palestine.</p>
        </hgroup>
        <div></div>
      </div>
    </header>
  );
}