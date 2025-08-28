from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
DB_NAME = os.environ.get('DB_NAME', 'appdb')
db = client[DB_NAME]

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ------------------- Existing demo endpoints -------------------
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

@api_router.get("/")
async def root():
    return {"message": "Hello World"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    _ = await db.status_checks.insert_one(status_obj.model_dump())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# ------------------- Portfolio Models -------------------
class CTA(BaseModel):
    label: str
    target: str

class Hero(BaseModel):
    name: str
    tagline: str
    roles: List[str]
    ctaPrimary: CTA
    ctaSecondary: CTA

class SkillItem(BaseModel):
    name: str
    level: int

class SkillCategory(BaseModel):
    key: str
    title: str
    items: List[SkillItem]
    notes: str

class ProjectLink(BaseModel):
    github: Optional[str] = None
    live: Optional[str] = None

class Project(BaseModel):
    id: str
    title: str
    summary: str
    tags: List[str]
    color: str
    details: str
    links: Optional[ProjectLink] = None

class GalleryItem(BaseModel):
    id: str
    title: str
    tone: str
    category: str

class GalleryPhoto(BaseModel):
    id: str
    url: str
    w: int
    h: int
    category: str

class ContactCreate(BaseModel):
    name: str
    email: EmailStr
    message: str
    interest: str

class Contact(ContactCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    createdAt: datetime = Field(default_factory=datetime.utcnow)

# ------------------- Seed Data -------------------
DEFAULT_HERO = Hero(
    name="Aman Bansal",
    tagline="Flutter Dev · UI/UX Designer · ML/DL · Photographer",
    roles=["UI/UX Designer", "App Developer", "Photographer", "Data Science"],
    ctaPrimary=CTA(label="View Projects", target="projects"),
    ctaSecondary=CTA(label="Contact", target="contact"),
)

DEFAULT_SKILLS: List[SkillCategory] = [
    SkillCategory(
        key="flutter",
        title="Flutter",
        items=[
            SkillItem(name="Dart", level=85),
            SkillItem(name="Riverpod/Bloc", level=78),
            SkillItem(name="Firebase", level=80),
            SkillItem(name="Animations", level=72),
            SkillItem(name="CI/CD", level=65),
        ],
        notes="Building performant cross-platform apps with clean architecture, theming, and pixel-perfect UI.",
    ),
    SkillCategory(
        key="uiux",
        title="UI/UX",
        items=[
            SkillItem(name="Wireframing", level=88),
            SkillItem(name="Figma", level=86),
            SkillItem(name="Design Systems", level=82),
            SkillItem(name="Prototyping", level=80),
            SkillItem(name="Usability", level=78),
        ],
        notes="Human-centered design with accessible color systems, micro-interactions, and component libraries.",
    ),
    SkillCategory(
        key="ml",
        title="ML/DL",
        items=[
            SkillItem(name="Python", level=82),
            SkillItem(name="PyTorch/TensorFlow", level=74),
            SkillItem(name="Computer Vision", level=76),
            SkillItem(name="NLP", level=65),
            SkillItem(name="MLOps", level=58),
        ],
        notes="End-to-end experimentation, data handling, and deploying models as APIs/edge experiences.",
    ),
    SkillCategory(
        key="photo",
        title="Photography",
        items=[
            SkillItem(name="Portraits", level=70),
            SkillItem(name="Events", level=72),
            SkillItem(name="Animals", level=62),
            SkillItem(name="Materialistic", level=68),
            SkillItem(name="Lightroom", level=78),
        ],
        notes="Exploring light, texture and form. Minimal post-processing and strong composition.",
    ),
]

DEFAULT_PROJECTS: List[Project] = [
    Project(
        id="skin-uiux",
        title="Skin Cancer Detection — UI/UX",
        summary="Research-led product UX for skin lesion capture and analysis flows.",
        tags=["UX Research", "UI Design", "Health"],
        color="#ffd1e7",
        details="Problem framing, capture journey, consent, edge-case handling, and high-fidelity prototypes.",
    ),
    Project(
        id="shopping-flutter",
        title="Shopping App — Flutter",
        summary="Modern e-commerce app with cart, checkout and clean architecture.",
        tags=["Flutter", "Firebase", "Riverpod"],
        color="#d987ff",
        details="Feature modules, Riverpod state, dynamic theming, and robust analytics.",
        links=ProjectLink(github="https://github.com/Awanmistcuber"),
    ),
    Project(
        id="commute-ui",
        title="Commute App — UI Project",
        summary="Transit and ride UX exploration with schedules and smart suggestions.",
        tags=["Design", "Prototype"],
        color="#88a2ff",
        details="Motion studies, empty states, and error recoveries across core flows.",
    ),
    Project(
        id="cube-next",
        title="Cube Website — Next.js",
        summary="Playful, performant 3D-inspired site with clean semantics.",
        tags=["Next.js", "UI", "Performance"],
        color="#b6cbcb",
        details="Focus on perceived performance, a11y, and micro-interactions.",
    ),
]

DEFAULT_GALLERY: List[GalleryItem] = [
    GalleryItem(id="g1", title="Portraits", tone="#2d2d2d", category="Portraits"),
    GalleryItem(id="g2", title="Events", tone="#3a003a", category="Events"),
    GalleryItem(id="g3", title="Animals", tone="#1f0033", category="Animals"),
    GalleryItem(id="g4", title="Materialistic", tone="#303030", category="Materialistic"),
]

# Free image URLs (royalty-free Unsplash) for seed only
DEFAULT_PHOTOS: List[GalleryPhoto] = [
    GalleryPhoto(id="p1", url="https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1200&auto=format&fit=crop", w=1200, h=1600, category="Portraits"),
    GalleryPhoto(id="p2", url="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&auto=format&fit=crop", w=1200, h=1500, category="Portraits"),
    GalleryPhoto(id="p3", url="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1400&auto=format&fit=crop", w=1400, h=934, category="Portraits"),
    GalleryPhoto(id="p4", url="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1300&auto=format&fit=crop", w=1300, h=1950, category="Portraits"),
    GalleryPhoto(id="p5", url="https://images.unsplash.com/photo-1520476891793-5d51e5f1a2c2?q=80&w=1400&auto=format&fit=crop", w=1400, h=933, category="Portraits"),
]

async def ensure_seed():
    if await db.hero.count_documents({}) == 0:
        await db.hero.insert_one(DEFAULT_HERO.model_dump())
    if await db.skills.count_documents({}) == 0:
        await db.skills.insert_many([s.model_dump() for s in DEFAULT_SKILLS])
    if await db.projects.count_documents({}) == 0:
        await db.projects.insert_many([p.model_dump() for p in DEFAULT_PROJECTS])
    if await db.gallery.count_documents({}) == 0:
        await db.gallery.insert_many([g.model_dump() for g in DEFAULT_GALLERY])
    if await db.gallery_photos.count_documents({}) == 0:
        await db.gallery_photos.insert_many([ph.model_dump() for ph in DEFAULT_PHOTOS])

# ------------------- Portfolio Endpoints -------------------
@api_router.get("/hero", response_model=Hero)
async def get_hero():
    await ensure_seed()
    doc = await db.hero.find_one({})
    if not doc:
        raise HTTPException(status_code=404, detail="Hero not found")
    return Hero(**doc)

@api_router.get("/skills", response_model=List[SkillCategory])
async def get_skills():
    await ensure_seed()
    docs = await db.skills.find().to_list(100)
    return [SkillCategory(**d) for d in docs]

@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    await ensure_seed()
    docs = await db.projects.find().to_list(100)
    return [Project(**d) for d in docs]

@api_router.get("/gallery", response_model=List[GalleryItem])
async def get_gallery():
    await ensure_seed()
    docs = await db.gallery.find().to_list(200)
    return [GalleryItem(**d) for d in docs]

@api_router.get("/gallery/photos", response_model=List[GalleryPhoto])
async def get_gallery_photos(category: Optional[str] = None):
    await ensure_seed()
    query = {"category": category} if category else {}
    docs = await db.gallery_photos.find(query).to_list(500)
    return [GalleryPhoto(**d) for d in docs]

@api_router.post("/contact", response_model=Contact, status_code=201)
async def create_contact(input: ContactCreate):
    contact = Contact(**input.model_dump())
    _ = await db.contacts.insert_one(contact.model_dump())
    return contact

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()