import { NavLink } from 'react-router-dom'
import NavbarProfileCard from './NavbarProfileCard'
import { useState } from 'react'; 

const links = [
  {
    to: "/naplo",
    label: "Napló",
    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><title>food-outline</title><path fill="currentColor" d="M1 22c0 .54.45 1 1 1h13c.56 0 1-.46 1-1v-1H1zM8.5 9C4.75 9 1 11 1 15h15c0-4-3.75-6-7.5-6m-4.88 4c1.11-1.55 3.47-2 4.88-2s3.77.45 4.88 2zM1 17h15v2H1zM18 5V1h-2v4h-5l.23 2h9.56l-1.4 14H18v2h1.72c.84 0 1.53-.65 1.63-1.47L23 5z"/></svg>),
  },
  {
    to: "/recept",
    label: "Recept",
    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><title>book-outline</title><path fill="currentColor" d="M6 22q-.825 0-1.412-.587T4 20V4q0-.825.588-1.412T6 2h12q.825 0 1.413.588T20 4v16q0 .825-.587 1.413T18 22zm0-2h12V4h-2v7l-2.5-1.5L11 11V4H6zm0 0V4zm5-9l2.5-1.5L16 11l-2.5-1.5z"/></svg>),
  },
  {
    to: "/social",
    label: "Social",
    icon: (<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><title>blog</title><path fill="currentColor" d="M4 24h10v2H4zm0-6h10v2H4zm22-4H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2M6 6v6h20V6Zm20 22h-6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2m-6-8v6h6v-6Z"/></svg>),
  },
];




function Navbar() {
  return (
    <div className="header-container min-h-screen w-64">
      <nav className="sidebar relative p-5">
        <div className="fixed">
          <h1 className="WezenTitle">Wezen</h1>
          <ul className="space-y-3">
            {links.map(({ to, label, icon }) => (
              <li key={to} className="">
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `flex items-center gap-2 text-left px-5 pt-1 font-bold text-[1.75rem] tracking-wider pb-2 hover:text-[1.75em] sticky border-2 rounded-lg ${
                      isActive ? "border-nav-text bg-nav-text text-secondary" : "border-transparent bg-transparent hover:bg-nav-text hover:text-secondary transition duration-300 ease-in-out"
                    }`
                  }
                >
                  {icon}
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
          <NavbarProfileCard />
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
