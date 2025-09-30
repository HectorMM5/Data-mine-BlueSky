from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List, Literal
import BS_processing
import Functionality.Algorithms as algo

app = FastAPI()

# Allow CORS from frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/posts")
def get_posts(
    feedIndex: int,
    limit: int = 10,
    sortBy: Literal["none", "likes", "comments", "reposts", "engagement"] = "none"
):
    posts = BS_processing.bskyGetPosts(feedIndex, limit)

    if sortBy != "none":
        func_name = f"sort{sortBy.capitalize()}"
        sort_func = getattr(algo, func_name, None)

        if not sort_func:
            raise HTTPException(status_code=400, detail=f"Unknown sort method: {sortBy}")
        
        posts = sort_func(posts)

    return [
        {
            "author": str(post.author),
            "text": post.text,
            "embed": post.embed,
            "likes": post.likes,
            "reposts": post.reposts,
            "comments": post.comments
        }
        for post in posts
    ]

