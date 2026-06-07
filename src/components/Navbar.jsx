import { NavLink } from "react-router-dom";
import logo from "../assets/download.jpg";
function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-[#07111f]/90 backdrop-blur-lg border-b border-green-500/10">
      <nav className="max-w-7xl mx-auto px-4 lg:px-6 h-20 flex items-center justify-between">

  {/* Logo */}
  <img
    src={logo}
    alt="Funngro"
    className="h-20 w-auto object-contain"
  />

  {/* Center Menu */}
  <div className="hidden md:flex items-center gap-12">
{/* 
    <NavLink
  to="/"
  end
  className={({ isActive }) =>
    `relative pb-2 transition-colors duration-300
    ${
      isActive
        ? "text-green-400"
        : "text-slate-300 hover:text-green-400"
    }
    after:absolute
    after:left-0
    after:bottom-0
    after:h-[2px]
    after:bg-green-400
    after:transition-all
    after:duration-300
    after:content-['']
    ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`
  }
>
  Teen
</NavLink> */}

<NavLink
  to="/"
  end
  className={({ isActive }) =>
    `px-4 py-2 rounded-full transition-all duration-300 ${
      isActive
        ? "bg-green-500/10 text-green-400 border border-green-400/20"
        : "text-slate-300 hover:text-green-400"
    }`
  }
>
  Teen
</NavLink>

   {/* <NavLink
  to="/company"
  className={({ isActive }) =>
    `relative pb-2 transition-colors duration-300
    ${
      isActive
        ? "text-green-400"
        : "text-slate-300 hover:text-green-400"
    }
    after:absolute
    after:left-0
    after:bottom-0
    after:h-[2px]
    after:bg-green-400
    after:transition-all
    after:duration-300
    after:content-['']
    ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`
  }
>
  Company
</NavLink> */}


<NavLink
  to="/company"
  className={({ isActive }) =>
    `px-4 py-2 rounded-full transition-all duration-300 ${
      isActive
        ? "bg-green-500/10 text-green-400 border border-green-400/20"
        : "text-slate-300 hover:text-green-400"
    }`
  }
>
  Company
</NavLink>

    <a href="#" className="text-slate-300 hover:text-green-400 transition">
      Stories
    </a>

    <a href="#" className="text-slate-300 hover:text-green-400 transition">
      About
    </a>

  </div>

  {/* Language Switch */}
  <div className="border border-green-500 rounded-full p-1 flex">
    <button className="bg-green-400 text-black px-4 py-1 rounded-full text-sm font-semibold">
      EN
    </button>

    <button className="px-4 py-1 text-sm text-white">
      HI
    </button>
  </div>

</nav>
    </header>
  );
}

export default Navbar;