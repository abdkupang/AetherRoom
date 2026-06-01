from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional, List, Any, Dict
from services.gemini_service import GeminiService
import logging

logger = logging.getLogger(__name__)
router = APIRouter()
gemini = GeminiService()


class LayoutRequest(BaseModel):
    roomType: str
    width: float
    height: float
    style: str
    preferences: Optional[str] = None


class PaletteRequest(BaseModel):
    style: str
    mood: Optional[str] = None
    baseColor: Optional[str] = None


class FurnitureSuggestRequest(BaseModel):
    roomId: Optional[str] = None
    currentItems: List[Dict[str, Any]] = []
    style: str
    roomType: Optional[str] = None


class ChatMessage(BaseModel):
    role: str
    content: str


class ChatRequest(BaseModel):
    messages: List[ChatMessage]
    context: Dict[str, Any] = {}


@router.post("/layout")
async def generate_layout(req: LayoutRequest):
    try:
        result = await gemini.generate_layout(
            room_type=req.roomType,
            width=req.width,
            height=req.height,
            style=req.style,
            preferences=req.preferences,
        )
        return result
    except Exception as e:
        logger.error(f"Layout generation error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/palette")
async def generate_palette(req: PaletteRequest):
    try:
        result = await gemini.generate_palette(
            style=req.style,
            mood=req.mood,
            base_color=req.baseColor,
        )
        return result
    except Exception as e:
        logger.error(f"Palette generation error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/furniture-suggest")
async def suggest_furniture(req: FurnitureSuggestRequest):
    try:
        result = await gemini.suggest_furniture(
            current_items=req.currentItems,
            style=req.style,
            room_type=req.roomType,
        )
        return result
    except Exception as e:
        logger.error(f"Furniture suggestion error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/chat")
async def chat(req: ChatRequest):
    try:
        result = await gemini.chat(
            messages=[m.dict() for m in req.messages],
            context=req.context,
        )
        return result
    except Exception as e:
        logger.error(f"Chat error: {e}")
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/analyze")
async def analyze_room(room: Dict[str, Any]):
    try:
        result = await gemini.analyze_room(room)
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
