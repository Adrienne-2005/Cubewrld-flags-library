import { FaGithub } from "react-icons/fa";
import { SiNpm } from "react-icons/si";

const footerInfo = [
  {
    id: 'explore',
    header: 'Explore',
    items: ['Browse flags', '2:1 flags', '3:2 flags', 'Square flags', 'Circle flags']
  },
  {
    id: 'developers',
    header: 'Developers',
    items: ['Getting started', 'Installation', 'Documentation', 'GitHub', 'npm package']
  },
  {
    id: 'project',
    header: 'Project',
    items: ['About', 'Changelog', 'License', 'Flag attribution', 'Report an issue']
  }
];

export default function Footer() {
  return (
    <footer className='bg-linear-to-b from-slate-800 to-[#162032] text-white shrink-0 px-[5%] md:px-[10%] pt-15 pb-6'>
      <div className='grid grid-cols-2 md:grid-cols-4 gap-10'>
        <div className='space-y-4'>
          <figure className='flex items-center gap-3'>
            <img src={`${import.meta.env.BASE_URL}footer-icon.svg`} alt='CubeWrld logo' className='w-8 h-auto' />
            <p className='text-lg font-bold'>CubeWrld</p>
          </figure>

          <p className='font-medium leading-snug'>The world, one flag at a time.</p>
          <p className='text-sm text-slate-400 leading-relaxed'> An open-source collection of optimized SVG country flags, crafted for developers, designers, and everyone in between.</p>

          <div className='flex items-center gap-5 text-xl pl-[5%]'>
            <a href='https://github.com/Adrienne-2005/Cubewrld-flags-library' target='_blank' rel='noopener noreferrer' aria-label='GitHub' className='hover:text-slate-400 transition-colors'>
              <FaGithub className="inline-block size-5 align-middle" aria-hidden="true" />
            </a>
            <a href='https://www.npmjs.com/package/cubewrld' target='_blank' rel='noopener noreferrer' aria-label='npm' className='hover:text-slate-400 transition-colors' >
              <SiNpm className="inline-block size-5 align-middle" aria-hidden="true" />
            </a>
          </div>
        </div>

        {footerInfo.map(function (section) {
          return (
            <div key={section.id} className='space-y-4 md:justify-self-center text-left'>
              <h3 className='font-semibold'>{section.header}</h3>
              <ul className='space-y-3 text-sm text-slate-400'>
                {section.items.map(function (item) {
                  return (
                    <li key={item} className="cursor-pointer">{item}</li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </div>

      <div className='border-t border-slate-700 mt-10 pt-6 flex flex-col sm:flex-row justify-between gap-3 text-sm text-slate-400'>
        <p> © {new Date().getFullYear()} CubeWrld. An open-source flag libraries.</p>
        <p>193 countries · 772 SVG flags · 4 formats</p>
      </div>

    </footer>
  );
}