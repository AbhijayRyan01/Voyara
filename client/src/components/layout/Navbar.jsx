const Navbar = ({ logout }) => {

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-10 py-6">

      <div className="max-w-7xl mx-auto flex items-center justify-between">
    
        {/* LOGO */}
        <h1 className="text-3xl font-bold text-white tracking-wide">
          Voyara
        </h1>



        {/* NAV LINKS */}
        <nav className="hidden md:flex items-center gap-10 text-white/80">

          <a href="#" className="hover:text-white transition">
            Destinations
          </a>

          <a href="#" className="hover:text-white transition">
            Packages
          </a>

          <a href="#" className="hover:text-white transition">
            Stories
          </a>

          <a href="#" className="hover:text-white transition">
            Contact
          </a>

        </nav>



        {/* LOGOUT BUTTON */}
        <button
          onClick={logout}
          className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition cursor-pointer"
        >

          Logout

        </button>

      </div>

    </header>
  );
};

export default Navbar;