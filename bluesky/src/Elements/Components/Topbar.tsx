import '../Stylesheets/Topbar.css';
import ChangeFeedButton from './ChangeFeedButton'

function Topbar() {
    return (
        <header className="bar">
            <div>Logo</div>
            <div style={{ display: 'flex', gap: '2rem' }}>
                <ChangeFeedButton label={'←'} />
                <div className="barObject">FeedName</div>
                <ChangeFeedButton label={'→'} />
            </div>
            <div>About</div>
        </header>
    );
}

export default Topbar;