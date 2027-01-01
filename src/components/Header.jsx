export default function Header() {
  return (
    <header className='bg-linear-to-b from-[#162032] to-slate-800'>
      <section className=''>
        <hgroup className='text-white px-[4%] md:px-[10%]'>
          <div className='grid lg:grid-cols-2 py-20'>
            <div className='block space-y-7'>
              <h1 className='text-5xl font-medium'>Official countries</h1>
              <p className='leading-relaxed indent-10 text-slate-400'>There are 193 countries which are members of the United Nations. In addition to these countries, the UN also recognises two further ‘observer’ states – the  Vatican City and the State of Palestine .</p>
            </div>
            <div></div>
          </div>
        </hgroup>
      </section>
    </header>
  )
}