import os
import time
import base64
import hashlib
import requests
from pathlib import Path
from typing import List, Literal
import json

from PIL import Image
from pydantic import BaseModel, Field, ValidationError, ConfigDict
from openai import OpenAI
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

# Config
DATA_DIR = Path(__file__).resolve().parent / "data"
DATA_DIR.mkdir(parents=True, exist_ok=True)

RAW_FACE_PATH = DATA_DIR / "face.jpg"
FACE_PATH = DATA_DIR / "face.jpg"

HEADERS = {
    "User-Agent": "Mozilla/5.0",
    "Cache-Control": "no-cache",
    "Pragma": "no-cache",
}

# Load API key from environment variable
OPENAI_API_KEY = os.environ.get("OPENAI_API_KEY")
if not OPENAI_API_KEY:
    raise RuntimeError("OPENAI_API_KEY environment variable is not set. Copy .env.example to .env and add your key.")

client = OpenAI(api_key=OPENAI_API_KEY)

# Fetch random AI face
def fetch_face(path: Path):
    bust = str(time.time_ns())
    r = requests.get(
        "https://thispersondoesnotexist.com/",
        params={"_": bust},
        headers=HEADERS,
        timeout=30,
    )
    r.raise_for_status()
    if "image" not in r.headers.get("Content-Type", ""):
        raise RuntimeError("Did not receive an image")
    path.write_bytes(r.content)

# Normalize image
def normalize_face(input_path: Path, output_path: Path, size=400, quality=72):
    img = Image.open(input_path).convert("RGB")
    img = img.resize((size, size), Image.LANCZOS)
    img.save(output_path, format="JPEG", quality=quality, optimize=True)

class EducationItem(BaseModel):
    model_config = ConfigDict(extra="forbid")
    school: str
    degree: str
    start_date: str
    end_date: str

class ExperienceItem(BaseModel):
    model_config = ConfigDict(extra="forbid")
    title: str
    company: str
    start_date: str = Field(pattern=r"^\d{4}-\d{2}$")
    end_date: str
    description: str

class ProfileJSON(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: str
    headline: str
    location: str
    about: str
    experience: List[ExperienceItem] = Field(min_length=2, max_length=4)
    education: List[EducationItem] = Field(min_length=1, max_length=2)

def image_to_data_url(path: Path) -> str:
    b64 = base64.b64encode(path.read_bytes()).decode("utf-8")
    return f"data:image/jpeg;base64,{b64}"

def cache_key_for(path: Path, style: str) -> Path:
    h = hashlib.sha256(path.read_bytes()).hexdigest()
    return DATA_DIR / f"profile.json"

# Pass Image to GPT and generate profile
def generate_profile_from_image(
    image_path: Path,
    style: Literal["ai", "real"] = "ai",
) -> ProfileJSON:

    cache_path = cache_key_for(image_path, style)
    if cache_path.exists():
        cache_path.unlink()

    prompt = f"""
Generate a fictional but highly realistic LinkedIn profile for a private guessing game.

1. **Realism Rules**:
   - Keep content plausible and grounded. Achievements must be specific but modest.
   - Human voice with varied sentence length. Mild imperfections are OK (one small quirk), but keep it professional.
   - Use SPECIFIC, real-world tools (e.g., "Jira", "Salesforce", "Python", "Tableau") relative to the role.
   - Avoid "AI-sounding" fluff like "unwavering commitment" or "synergistic oversight".
   - Include believable career gaps or lateral moves if style="real".
   - **Crucial**: The 'about' section should sound human, first-person (usually), and slightly distinct.
   - **Crucial**: Experience descriptions should be short paragraphs (2-3 sent.), NOT bullets.

2. **Style**:
   - If style="ai": Polished, keyword-heavy, slightly generic perfectness.
   - If style="real": Varied sentence length, maybe a typo or lower-case header, more personal voice.

3. **Education**:
   - Infer plausible degree/university based on role and age.

4. **Output**:
   - JSON ONLY.

About section:
- First person.
- 3–6 sentences.
- Include one concrete detail, but don’t exaggerate.

Return ONLY valid JSON matching the schema.
"""

    resp = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {
                "role": "user",
                "content": [
                    {"type": "text", "text": prompt},
                    {
                        "type": "image_url",
                        "image_url": {
                            "url": image_to_data_url(image_path),
                            "detail": "low",
                        },
                    },
                ],
            }
        ],
        response_format={
            "type": "json_schema",
            "json_schema": {
                "name": "LinkedInProfile",
                "strict": True,
                "schema": ProfileJSON.model_json_schema(),
            },
        },
    )

    raw = resp.choices[0].message.content

    try:
        profile = ProfileJSON.model_validate_json(raw)
    except ValidationError as e:
        raise RuntimeError(f"Invalid JSON from model:\n{e}\n\nRAW:\n{raw}")

    cache_path.write_text(profile.model_dump_json(indent=2))
    return profile

def create_ai_profile():
    print("Fetching synthetic face…")
    fetch_face(RAW_FACE_PATH)

    print("Normalizing image…")
    normalize_face(RAW_FACE_PATH, FACE_PATH)

    print("Generating profile JSON…")
    profile = generate_profile_from_image(FACE_PATH, style="ai")
    
    return profile.model_dump()

def main():
    profile = create_ai_profile()
    # verification print if run directly
    print(json.dumps(profile, indent=2))


if __name__ == "__main__":
    main()