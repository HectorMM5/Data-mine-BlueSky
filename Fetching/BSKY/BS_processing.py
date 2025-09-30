from atproto import Client
from atproto import models
from credentials import BLUESKY_USERNAME, BLUESKY_PASSWORD
from playwright.sync_api import sync_playwright
import sys
import os
from typing import List

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'Functionality')))

from Functionality.Posts import PostObject

client = Client()
client.login(BLUESKY_USERNAME, BLUESKY_PASSWORD)

feed_urls: List[str] = [
    "https://bsky.app/profile/bsky.app/feed/whats-hot",
    "https://bsky.app/profile/bossett.social/feed/for-science",
    "https://bsky.app/profile/bsky.art/feed/art-new",
    "https://bsky.app/profile/daryllmarie.bsky.social/feed/aaagllxbcbsje",
    "https://bsky.app/profile/clarabelle.xyz/feed/aaabrbjcg4hmk"
]

def transformFeedURL(url):
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        page = browser.new_page()
        page.goto(url)
        page.wait_for_selector('xpath=//div[contains(text(), "@")]', timeout=10000)

        element = page.locator('xpath=//div[contains(text(), "@")]')

        owner_username = element.text_content().strip()[2:-1]
        owner_did = client.get_profile(actor=(owner_username))["did"]
        feed_id = url.split("/")[-1]

        uri = 'at://' + owner_did + '/app.bsky.feed.generator/' + feed_id

        return uri
    

def getFeed(uri, limit):
    try:
        content = client.app.bsky.feed.get_feed({
            'feed': uri,
            'limit': limit
        })

        return content
      
    except Exception as e:  
        print(f"Error: The URI was invalid.")

        return None 


def extract_image_urls(e: dict | None) -> list[str]:
    if not e:
        return []
    if "$type" in e and e["$type"] == "app.bsky.embed.images#view":
        return [
            img["fullsize"] if "fullsize" in img and img["fullsize"] 
            else img["thumb"] for img in (e["images"] if "images" in e and e["images"] else [])
            if ("fullsize" in img and img["fullsize"]) or ("thumb" in img and img["thumb"])
        ]
    return ["Empty"]

def bskyGetPosts(feedIndex : int, limit : int = 50):
    uri = transformFeedURL(feed_urls[feedIndex])
    feed = getFeed(uri, limit)

    posts = []    
    for post in feed["feed"]:
        post = post["post"]

        images = extract_image_urls(post["embed"])

        if post["embed"]:
            e = post["embed"]

            if isinstance(e, models.AppBskyEmbedImages.View):
              images = [img.fullsize for img in e.images]
        
        posts.append(
            PostObject(
                post["author"], 
                post["record"]["text"], 
                images, 
                post["like_count"], 
                post["repost_count"], 
                post["reply_count"]))

    return posts


