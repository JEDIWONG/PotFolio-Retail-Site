import { Link, useLocation } from 'react-router';
import { useEffect, useState } from 'react';

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const disableScrollEffect = location.pathname.startsWith("/shop/product")
                              ||location.pathname.startsWith("/login")
                              ||location.pathname.startsWith("/cart");

  useEffect(() => {
    if (disableScrollEffect) {
      setScrolled(true);
      return;
    }

    const onScroll = () => setScrolled(window.scrollY > 50);

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, [disableScrollEffect]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-999 transition-colors duration-300 ${
        scrolled
          ? 'bg-white border-b border-gray-200 shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="px-10 h-16 flex items-center justify-between">
        <Link to="/" className={`text-lg font-bold  ${scrolled?'text-gray-900':'text-white'}`}>
          PotFolio
        </Link>

        <div className="flex items-center gap-4">
          <Link to="/" className={`text-lg  ${scrolled?'text-gray-700 hover:text-gray-900':'text-white'}`}>
            Home
          </Link>
          <Link to="/shop" className={`text-lg  ${scrolled?'text-gray-700 hover:text-gray-900':'text-white'}`}>
            Shop
          </Link>
          <Link to="/cart" className={`text-lg  ${scrolled?'text-gray-700 hover:text-gray-900':'text-white'}`}>
            Cart
          </Link>
          <Link
            to="/auth/login"
            className={`text-lg font-bold px-4 py-2 rounded-md  ${scrolled?'bg-gray-900 text-white hover:bg-gray-700':'bg-white text-black hover:bg-white-700'}`}
          >
            Login
          </Link>
        </div>
      </nav>
    </header>
  );
}
export default Header;   