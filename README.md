# WORK IN PROGRESS

## To try the program, follow these steps:

1. Open an account at Bluesky, and remember your username and password
2. Create a credentials.py file and add it in Fetching/BSKY folder (these are never used for anything but accessing the API)
3. Write your credentials in the following format:

```
BLUESKY_USERNAME="<username>.bsky.social"
BLUESKY_PASSWORD="<password>"
```

4. Download requirements
5. Run using docker compose - you may need to refresh the website a couple of times before fetching begins (proper wait for API service has not been added yet)
