// Modified APIFetcher.tsx
import { useEffect, useState } from "react";
import { type Post } from "./Post";

function useFeedFetcher(sortBy: string = "none") {
    // State to hold the fetched posts.
    const [posts, setPosts] = useState<Post[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // This function fetches posts and updates the component's state.
    const fetchPosts = async (limit: number = 5, feedIndex: number = 0) => {
        setIsLoading(true);
        try {
            const res = await fetch(`http://localhost:8000/api/posts?feedIndex=${feedIndex}&limit=${limit}&sortBy=${sortBy}`);
            if (!res.ok) {
                throw new Error("Failed to fetch posts.");
            }
            const data: Post[] = await res.json();
            // This is the key change: update the posts state here.

            console.log(data[0].embed)

            setPosts(currentPosts => [...currentPosts, ...data]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts(11, 0); 
    }, []);

    // We now return the posts, loading state, error, and the fetch function itself.
    // This allows the calling component to get the data and trigger more fetches.
    return { posts, isLoading, fetchPosts, setPosts };
}

export default useFeedFetcher;