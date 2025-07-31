import { useEffect, useState } from "react";
import { type Post } from "./Post";

function useFetchPosts(sortBy : string = "none") {
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        fetch(`http://localhost:8000/api/posts?feedIndex=0&limit=5&sortBy=${sortBy}`)
            .then((res) => res.json())
            .then((data: Post[]) => {
                setPosts(data);
            })
            .catch((err) => {
                console.error("Failed to load posts:", err);
            });
    }, []);

    return { posts };
}

export default useFetchPosts;
