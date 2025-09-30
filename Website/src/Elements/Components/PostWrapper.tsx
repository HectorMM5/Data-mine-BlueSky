import { type Post } from "../../Scripts/Post";
import "../Stylesheets/PostWrapper.css";

interface PostWrapperProps {
  post: Post;
}

function PostWrapper({ post }: PostWrapperProps) {
  console.log("RAWR" + post.embed)
  return (
    <div className="postWrapper">
      <div className="bodyText">{post.text}</div>
      <div className="imageContainer">
        {post.embed.map((url, i) => (
          <img
            key={`${url}-${i}`}
            src={url}
            alt={`post image ${i + 1}`}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        ))}
      </div>

      <div className="statistics">
        ❤️ {post.likes} | 🔁 {post.reposts} | 💬 {post.comments}
      </div>
    </div>
  );
}

export default PostWrapper;
