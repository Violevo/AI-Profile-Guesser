import os
import random
import requests
import json
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Load API keys from environment variables
GOOGLE_API_KEY = os.environ.get("GOOGLE_API_KEY")
GOOGLE_CSE_ID = os.environ.get("GOOGLE_CSE_ID")
BRIGHTDATA_API_KEY = os.environ.get("BRIGHTDATA_API_KEY")

API_URL = "https://www.googleapis.com/customsearch/v1"


def google_search(query, start=1, num=10):
    params = {
        "key": GOOGLE_API_KEY,
        "cx": GOOGLE_CSE_ID,
        "q": query,
        "start": start,
        "num": num,
    }
    r = requests.get(API_URL, params=params, timeout=15)
    r.raise_for_status()
    return r.json()


def extract_linkedin_links(payload):
    links = set()
    for item in payload.get("items", []):
        link = item.get("link", "")
        if "linkedin.com/in/" in link:
            links.add(link.split("?")[0])
    return list(links)


def get_random_linkedin_profile(pages=3):
    all_links = set()
    query = "site:linkedin.com/in"

    start = 1
    for _ in range(pages):
        data = google_search(query, start=start)
        links = extract_linkedin_links(data)
        all_links.update(links)
        start += 10

    if not all_links:
        return None

    return random.choice(list(all_links))


def scrape_linkedin(link):
    if not BRIGHTDATA_API_KEY:
        raise RuntimeError("BRIGHTDATA_API_KEY environment variable is not set. Copy .env.example to .env and add your key.")
    
    headers = {
        "Authorization": f"Bearer {BRIGHTDATA_API_KEY}",
        "Content-Type": "application/json",
    }

    data = json.dumps({
        "input": [{"url": link}],
    })

    response = requests.post(
        "https://api.brightdata.com/datasets/v3/scrape?dataset_id=gd_l1viktl72bvl7bjuj0&notify=false&include_errors=true",
        headers=headers,
        data=data,
    )

    response.raise_for_status()
    return filter_profile(response.json())


def filter_profile(data):
    """
    Cleans raw LinkedIn scrape data to match the game's requirements.
    Removes metadata, posts, analytics, and identifiers.
    """
    if not data:
        return None

    # Helper to construct location
    loc_parts = [data.get("city"), data.get("country_code")]
    location = ", ".join([p for p in loc_parts if p])

    # Helper for headline (use first sentence of about or current role)
    headline = ""
    if data.get("about"):
        headline = data.get("about").split(".")[0][:80]
    
    # Core Identity
    profile = {
        "name": data.get("name"),
        "headline": headline,
        "location": location,
        "about": data.get("about"),
        "avatar": data.get("avatar"),
        "experience": [],
        "education": [],
    }

    # Clean Education
    raw_edu = data.get("education", [])
    if isinstance(raw_edu, list):
        for item in raw_edu:
            profile["education"].append({
                "school": item.get("school") or item.get("title"), # specific mapping
                "degree": item.get("degree"),
                "start_date": item.get("start_year"),
                "end_date": item.get("end_year"),
            })

    # Clean Experience
    # Sometimes 'experience' is null in the scrape, but 'current_company' exists
    raw_exp = data.get("experience", [])
    if not raw_exp and isinstance(raw_exp, list):
        # If it's an empty list, leave it empty.
        pass
    elif not raw_exp and data.get("current_company"):
        # Fallback if experience is None but current_company is present
        cc = data.get("current_company")
        profile["experience"].append({
            "company": cc.get("name"),
            "title": "Current Employee", # Fallback
            "start_date": None,
            "end_date": "Present",
            "description": None
        })
    elif isinstance(raw_exp, list):
        for item in raw_exp[:5]: # Limit to 5 entries
            profile["experience"].append({
                "title": item.get("title"),
                "company": item.get("company"),
                "start_date": item.get("start_date"),
                "end_date": item.get("end_date"),
                "description": item.get("description"),
            })

    return profile


def create_real_profile():
    if not GOOGLE_API_KEY or not GOOGLE_CSE_ID:
        raise RuntimeError("Set GOOGLE_API_KEY and GOOGLE_CSE_ID")

    print("Searching for profile...")
    link = get_random_linkedin_profile(pages=3)
    if not link:
        raise RuntimeError("Could not find a LinkedIn profile.")
    
    print(f"Scraping {link}...")
    result = scrape_linkedin(link)
    if not result:
        raise RuntimeError("Scrape failed or empty.")
    
    # Download avatar
    script_dir = os.path.dirname(os.path.abspath(__file__))
    data_dir = os.path.join(script_dir, "data")
    if not os.path.exists(data_dir):
        os.makedirs(data_dir)

    avatar_url = result.get("avatar")
    if avatar_url:
        try:
            print(f"Downloading avatar from {avatar_url}...")
            img_data = requests.get(avatar_url, timeout=15).content
            face_path = os.path.join(data_dir, "face.jpg")
            with open(face_path, "wb") as f:
                f.write(img_data)
        except Exception as e:
            print(f"Failed to download avatar: {e}")
            
    # Save json for debugging
    output_path = os.path.join(data_dir, "profile.json")
    with open(output_path, "w", encoding="utf-8") as f:
        json.dump(result, f, indent=2)

    return result

if __name__ == "__main__":
    create_real_profile()
