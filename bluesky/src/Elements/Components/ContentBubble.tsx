import '../Stylesheets/ContentBubble.css';
import ImageLandscape from "../../assets/image.png"
import { useState } from "react";
import PostWrapper from "./PostWrapper";

function ContentBubble() {
    const [postText, setPostText] = useState("This is a placeholder post text.");

    const handleClick = () => {
        setPostText("New post content loaded!");
    };

    return (
        <div className="contentStyle">
            <h1>Welcome to Bluesky</h1>
            <div className="arrowPostWrapper">
                <button className="arrowButton">&lt;</button>
                <PostWrapper

                    header={<h2>Feed Title</h2>}
                    bodyText={<p>{postText}</p>}
                    img={
                        <img className="imageLandscape"
                            src={ImageLandscape}
                            alt="Preview"
                        />

                    }
                    post={{
                        title: "Post Title",
                        text: postText,
                        likes: 0,
                        reposts: 0,
                        replies: 0
                    }}
                />
                <button className="arrowButton">&gt;</button>
            </div>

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
