// usePostStorage.tsx
import { useState } from 'react';
import useFeedFetcher from './APIFetcher';
import { type Post } from "./Post";

function usePostStorage() {
    const { posts, isLoading, fetchPosts, setPosts } = useFeedFetcher();
    const [history, setHistory] = useState<Post[]>([]);
    const [feedIndex, setFeedIndex] = useState<number>(0);

    const getNextPost = () => {
        // If there's a post to view, move it to history and update the current posts.
        if (posts.length > 0) {
            setHistory(currentHistory => [...currentHistory, posts[0]]);
            setPosts(currentPosts => currentPosts.slice(1));
        }

        if (posts.length <= 5 && !isLoading) {
            fetchPosts(5, feedIndex);
        }
    };

    const getPreviousPost = () => {
        if (history.length > 0) {
            // Get the last post from the history
            const previousPost = history[history.length - 1];

            // Add it back to the front of the posts array
            setPosts(prevPosts => [previousPost, ...prevPosts]);

            // Remove it from history
            setHistory(prevHistory => prevHistory.slice(0, -1));
        }
    };

    const clearAndRenewPosts = (feedIndex: number) => {
        setFeedIndex(feedIndex)
        fetchPosts(10, feedIndex)
        setHistory([])
    }

    return {
        currentPost: posts[0], // The current post is always the first element.
        isLoading,
        getNextPost,
        getPreviousPost,
        clearAndRenewPosts
    };
}

export default usePostStorage;