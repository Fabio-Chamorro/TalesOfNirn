import { Link, Outlet } from "react-router-dom"
import "./Navbar.css"
export function Navbar() {
    return <div className="page-layout">
        <header className="navbar-header">
            <nav className="wiki-navigation" aria-label="Main navigation">
                <a className="wiki-brand" href="/" aria-label="Delvebound home">
                    <span>D</span>
                </a>
                <div className="wiki-menu">
                    <Link to="/">Home</Link>
                    <Link to="/player/S'holato">Character Sheet</Link>
                    <Link to="/player-edit/S'holato">Character Sheet Editor</Link>
                    <a href="https://wiki.uestrpg.com/index.php/Main_Page">Wiki</a>
                </div>
                <form className="wiki-search" role="search">
                    <input type="search" aria-label="Search wiki" placeholder="Search UESTRPG Wiki" />
                    <button type="submit" aria-label="Search">Q</button>
                </form>
            </nav>
        </header>
        <main className="page-content">
            <Outlet />
        </main>
        <footer className="wiki-footer">Delvebound Wiki</footer>
    </div>
}