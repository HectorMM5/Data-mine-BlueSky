import '../Stylesheets/ContentBubble.css';
import { useState } from "react";
import PostWrapper from "./PostWrapper";
import useFetchPosts from "../../Scripts/APIFetcher";
import { type Post } from "../../Scripts/Post";

function ContentBubble() {
  const [index, setIndex] = useState(0);
  const { posts } = useFetchPosts();

  const handleNext = () => {
    setIndex((i) => (i + 1) % posts.length);
  };

  const currentPost = posts[index];

  return (
    <>
      {currentPost && <PostWrapper post={currentPost} />}
      <button onClick={handleNext}>Next Post</button>
    </>
  );
}


export default ContentBubble;
