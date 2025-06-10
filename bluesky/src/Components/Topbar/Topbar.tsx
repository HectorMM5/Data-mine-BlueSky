
function Topbar() {
    return (
        <header className="bar">
            <div>Logo</div>
            <nav>
                <ul style={{ display: 'flex', listStyle: 'none', margin: 0, padding: 0 }}>
                    <li className="barObject">Home</li>
                    <li className="barObject">About</li>
                    <li className="barObject">Contact</li>
                </ul>
            </nav>
        </header>
    );
}

export default Topbar;