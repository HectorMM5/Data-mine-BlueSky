
import ContentBubble from "./ContentBubble";
import Topbar from "./Topbar";
import '../Stylesheets/Body.css';

function Body() {
    return (
        <div className="bodyStyle">
            <Topbar />
            <ContentBubble />
        </div>
    );
}

export default Body;
