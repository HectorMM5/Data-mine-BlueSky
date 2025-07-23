import PostWrapper from "./PostWrapper";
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
                    row={<p>{postText}</p>}
                    img={
                        <img
                            src={ImageLandscape}
                            style={{ objectFit: "cover", width: "100%", height: "auto" }}
                            alt="Preview"
                        />
                    }
                />

                <button
                    onClick={handleClick}
                    style={{
                        marginTop: 20,
                        padding: 10,
                        backgroundColor: "transparent",
                        color: 'white'
                    }}
                >
                    Load New Post
                </button>
            </div>
    );
}

export default ContentBubble;
