from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from Processing import BS_processing


app = FastAPI()

# Allow requests from your frontend (e.g., Vite on port 5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
 

@app.get("/api/posts")
def api_get_posts(feedIndex: int, limit: int = 10):
    posts = BS_processing.bskyGetPosts(feedIndex, limit)
    
    return [
        {
            "author": str(post.author),        # If it's an object
            "text": post.text,
            "likes": post.likeCount,
            "reposts": post.repostCount,
            "replies": post.replyCount
        }
        for post in posts
    ]


