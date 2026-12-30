export default function Header() {
  return (
    <>
      <header className=''>
        <section className=''>
          <nav className='flex items-center justify-between px-[4%] md:px-[8%] text-white py-6'>
            <figure className='flex flex-row gap-3'>
              <img src={`${import.meta.env.BASE_URL}icon.svg`} alt="Cubewrld logo" className="w-8 h-auto" />
              <p className='text-lg font-medium'>Cubewrld</p>
            </figure>

            <div className='text-lg font-light flex space-x-10'>
              <div className='space-x-2'>
                <i className="fa-brands fa-github"></i>
                <a href="https://github.com/Adrienne-2005/Cubewrld-flags-library" target='_blank'>Github</a>
              </div>

              <div className='space-x-2'>
                <i className="fa-brands fa-npm"></i>
                <a href="https://www.npmjs.com/package/cubewrld" target='_blank'>Npm</a>
              </div>
            </div>
          </nav>

          <hgroup className='bg-slate-800 text-white px-[4%] md:px-[10%]'>
            <div className='grid lg:grid-cols-2 py-20'>
              <div className='block space-y-7'>
                <h1 className='text-5xl font-semibold'>Official countries</h1>
                <p className='leading-relaxed indent-10'>There are <b>193 countries</b> which are members of the United Nations. It has since expanded to recognise 193 independent countries and the last of which was South Sudan in 2011. In addition to these 193 countries, the UN also recognises two further ‘observer’ states – the Vatican City (Holy See) and the State of Palestine. However, it is the list of 193 countries which is used to identify recognised countries worldwide.</p>
              </div>
              <div></div>
            </div>
          </hgroup>
        </section>
      </header>
    </>
  )
}