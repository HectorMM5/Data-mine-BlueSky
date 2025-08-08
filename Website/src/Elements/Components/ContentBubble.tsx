import PostWrapper from "./PostWrapper";
import '../Stylesheets/ContentBubble.css';
import usePostStorage from '../../Scripts/PostStorage'; 

function ContentBubble() {
  const { currentPost, getNextPost, getPreviousPost, isLoading } = usePostStorage();

  return (
    <div className="content-bubble-container">
      {/* Conditionally render the PostWrapper if currentPost exists */}
      {isLoading && <p>Loading posts...</p>}
      {currentPost && <PostWrapper post={currentPost} />}

      {/* Buttons to navigate */}
      <div className="navigation-buttons">
        <button 
          onClick={getPreviousPost}
          // Disable the button if we're on the first post
          disabled={!currentPost || !getPreviousPost}
        >
          Previous Post
        </button>
        <button 
          onClick={getNextPost}
          // Disable the button if we're loading or no posts exist
          disabled={!currentPost}
        >
          Next Post
        </button>
      </div>
    </div>
  );
}

export default ContentBubble;