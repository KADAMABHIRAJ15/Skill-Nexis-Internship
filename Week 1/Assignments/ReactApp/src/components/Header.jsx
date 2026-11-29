
function Header({ logo, links }) {
    return (
        <header className="header">
            <h2>{logo}</h2>

            <nav>
                {links.map((link, index) => (
                    <a href={link.url} key={index}>
                        {link.name}
                    </a>
                ))}
            </nav>
        </header>
    );
}

export default Header;
