import logo from '../assets/logo.png';
import './Header.css'

export default function Header() {
  return (
    <header className='flex flex-col items-center mt-8 mb-16 '>
      <img src={logo} alt="A canvas" className='mt-8 w-44 h-33 object-contain' />
      <h1 className='text-4xl md:text-2xl font-semibold tracking-widest text-center uppercase text-amber-800 '>ReactArt</h1>
      <p>A community of artists and art-lovers.</p>
    </header>
  );
}
