import { Link } from "react-router-dom";
import "./Home.css";

export function Home() {
    return <article className="wiki-main">
        <h1>Main Page</h1>
        <section className="wiki-banner" aria-label="Delvebound">
            <span>The Elder Scrolls</span>
            <strong>TALES OF NIRN</strong>
            <small>UNOFFICIAL ELDER SCROLLS TABLETOP ROLE PLAYING GAME</small>
            <em>BASED ON FIFTH EDITION (2014)</em>
        </section>
        <nav className="home-actions" aria-label="Character links">
            <Link to="/player/Hides-Behind">Hides-Behind</Link>
            <Link to="/player/S'holato">S'holato</Link>
            <Link to="/player/Goncourtain Elberienele">Goncourtain Elberienele</Link>
            <Link to="/player/Gunder War-bear">Gunder War-bear</Link>
        </nav>
        <p><strong>Welcome to the Tales of Nirn official campaign web!</strong> This web aims to provide an indexable source of information on the fan-made and homebrewed TRPG set in the Elder Scrolls Universe utilizing Dungeons and Dragons 5th Edition. This site does not aim to replace the handcrafted books, but instead aims to supplement their use and provide an easier way to navigate the content.</p>
        <div className="wiki-divider"></div>
        <p>This wiki is a community project and is currently incomplete. We are constantly updating and adding many of the completed works, and adding new items for playtest, review, and community content.</p>
    </article>
}