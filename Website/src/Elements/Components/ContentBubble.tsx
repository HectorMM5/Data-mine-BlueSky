import PostWrapper from "./PostWrapper";
import '../Stylesheets/ContentBubble.css';
import usePostStorage from '../../Scripts/PostStorage';



function ContentBubble() {
  const { currentPost, getNextPost, getPreviousPost, isLoading } = usePostStorage();

  return (
    <div id="contentBubble">
      {/* Conditionally render the PostWrapper if currentPost exists */}
      {isLoading && <p>Loading posts...</p>}


      <div className="buttonWrapper">
        <button
          onClick={getPreviousPost}
          // Disable the button if we're on the first post
          disabled={!currentPost || !getPreviousPost}
        >
          {'\u2190'}
        </button>

      </div>

      {currentPost && <PostWrapper post={currentPost} />}

      <div className="buttonWrapper">
        <button
          onClick={getNextPost}
          // Disable the button if we're loading or no posts exist
          disabled={!currentPost}
        >
          {'\u2192'}
        </button>
      </div>
    </div>
  );
}

export default ContentBubble;