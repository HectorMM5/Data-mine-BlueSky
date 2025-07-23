import PostWrapper from "./PostWrapper";
import '../Stylesheets/ContentBubble.css';
import ImageLandscape from "../../assets/image.png"
import { useState } from "react";

function ContentBubble() {
    const [postText, setPostText] = useState("This is a placeholder post text.");

    const handleClick = () => {
        setPostText("New post content loaded!");
    };

    return (
        <div className="contentStyle">
                <h1>Welcome to Bluesky</h1>
                <PostWrapper
                    header={<h2>Feed Title</h2>}
                    bodyText={<p>{postText}</p>}
                    img={
                        <img className="imageLandscape"
                            src={ImageLandscape}
                            alt="Preview"
                        />
                    }
                />

                <button
                    onClick={handleClick}
                    className="loadNewPostButton"
                >
                    Load New Post
                </button>
            </div>
    );
}

export default ContentBubble;
