import { useEffect, useState } from "react";
import { type Post } from "./Post";

function useFetchPosts() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:8000/api/posts?feedIndex=0&limit=5`)
            .then((res) => res.json())
            .then((data: Post[]) => {
                setPosts(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error("Failed to load posts:", err);
                setLoading(false);
            });
    }, []);

    return { posts, loading };
}

export default useFetchPosts;
