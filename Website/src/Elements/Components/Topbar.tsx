import '../Stylesheets/Topbar.css';
import usePostStorage from '../../Scripts/PostStorage';
import { useState } from "react";

const feedNames = ["Trending", "Science", "Art", "Birds", "Books"];

function Topbar() {
    const postStorage = usePostStorage();
    const [feedIndex, setFeedIndex] = useState<number>(0);

    const changeFeed = (type: string) => {
        if (type == "Left") {
            if (feedIndex == 0) {
                setFeedIndex(feedNames.length - 1);
            } else {
                setFeedIndex(feedIndex - 1);
            }
        } else if (type == "Right") {
            if (feedIndex == feedNames.length - 1) {
                setFeedIndex(0);
            } else {
                setFeedIndex(feedIndex + 1);
            }
        }

        postStorage.clearAndRenewPosts(feedIndex)

    }

    return (
        <header className="bar">
            <div>Logo</div>
            <div style={{ display: 'flex', gap: '2rem' }}>
                <button onClick={() => changeFeed("Left")}>←</button>
                <div className="barObject">{feedNames[feedIndex]}</div>
                <button onClick={() => changeFeed("Right")}>→</button>
            </div>
            <div>About</div>
        </header>
    );
}

export default Topbar;