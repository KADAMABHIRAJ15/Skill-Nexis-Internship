
function Footer({ company, year, socialLinks }) {
    return (
        <footer className="footer">
            <p>
                © {year} {company}. All Rights Reserved.
            </p>

            <div>
                {socialLinks.map((item, index) => (
                    <a href={item.url} key={index}>
                        {item.name}
                    </a>
                ))}
            </div>
        </footer>
    );
}

export default Footer;
