import google.generativeai as genai
import os
import json
import re
from typing import Optional, List, Dict, Any
import logging

logger = logging.getLogger(__name__)


def extract_json(text: str) -> Any:
    """Extract JSON from Gemini response text."""
    # Try direct parse first
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        pass

    # Extract from code block
    match = re.search(r"```(?:json)?\s*([\s\S]*?)\s*```", text)
    if match:
        try:
            return json.loads(match.group(1))
        except json.JSONDecodeError:
            pass

    # Find first JSON object
    match = re.search(r"\{[\s\S]*\}", text)
    if match:
        try:
            return json.loads(match.group())
        except json.JSONDecodeError:
            pass

    return {"raw": text}


class GeminiService:
    def __init__(self):
        api_key = os.getenv("GEMINI_API_KEY", "")
        if api_key:
            genai.configure(api_key=api_key)
            self.model = genai.GenerativeModel("gemini-1.5-flash")
        else:
            logger.warning("GEMINI_API_KEY not set - using mock responses")
            self.model = None

    async def generate_layout(
        self,
        room_type: str,
        width: float,
        height: float,
        style: str,
        preferences: Optional[str] = None,
    ) -> Dict[str, Any]:
        if not self.model:
            return self._mock_layout(room_type, width, height, style)

        prompt = f"""You are an expert interior designer. Generate a furniture layout for:
- Room Type: {room_type}
- Room Dimensions: {width}cm × {height}cm
- Design Style: {style}
{f"- Additional Preferences: {preferences}" if preferences else ""}

Respond with ONLY a JSON object (no markdown, no extra text):
{{
  "furniture_placements": [
    {{
      "name": "furniture name",
      "category": "Sofa|Table|Chair|Bed|Lamp|Storage|Decoration",
      "x": number (cm from left wall),
      "y": number (cm from top wall),
      "width": number (cm),
      "height": number (cm),
      "rotation": number (degrees 0-360),
      "color": "#hexcolor",
      "reason": "why this placement"
    }}
  ],
  "design_tips": ["tip1", "tip2", "tip3"],
  "palette": ["#hex1", "#hex2", "#hex3", "#hex4"],
  "summary": "brief description of the layout",
  "tokens_used": 0
}}

Ensure all furniture fits within the room bounds ({width}×{height}cm). Max 8 furniture pieces."""

        response = self.model.generate_content(prompt)
        result = extract_json(response.text)
        result["tokens_used"] = getattr(response, "usage_metadata", {}).get("total_token_count", 0) if hasattr(response, "usage_metadata") else 0
        return result

    async def generate_palette(
        self,
        style: str,
        mood: Optional[str] = None,
        base_color: Optional[str] = None,
    ) -> Dict[str, Any]:
        if not self.model:
            return self._mock_palette(style)

        prompt = f"""You are an expert color consultant for interior design.
Generate a harmonious color palette for {style} style interior design.
{f"Mood/atmosphere: {mood}" if mood else ""}
{f"Base color to work with: {base_color}" if base_color else ""}

Respond with ONLY a JSON object:
{{
  "name": "palette name",
  "colors": [
    {{"hex": "#hexcode", "name": "color name", "usage": "walls|floor|furniture|accent|trim"}},
    {{"hex": "#hexcode", "name": "color name", "usage": "walls|floor|furniture|accent|trim"}},
    {{"hex": "#hexcode", "name": "color name", "usage": "walls|floor|furniture|accent|trim"}},
    {{"hex": "#hexcode", "name": "color name", "usage": "walls|floor|furniture|accent|trim"}},
    {{"hex": "#hexcode", "name": "color name", "usage": "walls|floor|furniture|accent|trim"}}
  ],
  "mood_description": "description of the atmosphere this palette creates",
  "complementary_materials": ["material1", "material2"],
  "tokens_used": 0
}}"""

        response = self.model.generate_content(prompt)
        result = extract_json(response.text)
        return result

    async def suggest_furniture(
        self,
        current_items: List[Dict],
        style: str,
        room_type: Optional[str] = None,
    ) -> Dict[str, Any]:
        if not self.model:
            return self._mock_furniture_suggest(style)

        current_summary = ", ".join([item.get("name", "") for item in current_items]) or "none"

        prompt = f"""You are an expert interior designer. Suggest furniture additions for a {style} {room_type or "room"}.
Current furniture: {current_summary}

Respond with ONLY a JSON object:
{{
  "suggestions": [
    {{
      "name": "furniture name",
      "category": "category",
      "reason": "why this piece would complement the existing furniture",
      "placement_hint": "where to place it",
      "estimated_dimensions": {{"width": 0, "height": 0}}
    }}
  ],
  "layout_tips": ["tip about rearranging existing pieces"],
  "style_notes": "how these additions enhance the {style} aesthetic"
}}"""

        response = self.model.generate_content(prompt)
        return extract_json(response.text)

    async def chat(self, messages: List[Dict], context: Dict) -> Dict[str, Any]:
        if not self.model:
            return self._mock_chat(messages[-1]["content"] if messages else "")

        room_context = f"""
Room: {context.get("roomName", "Unnamed Room")}
Dimensions: {context.get("width", "??")}×{context.get("height", "??")}cm
Style: {context.get("style", "Not specified")}
Current furniture: {", ".join([i.get("name", "") for i in context.get("items", [])])}
""" if context else ""

        system_prompt = f"""You are AetherAI, an expert interior designer assistant embedded in AetherRoom, a professional room planning app. 
You give concise, actionable design advice.
{room_context}
Keep responses under 150 words. Be specific and practical."""

        # Build conversation history for Gemini
        history = []
        for msg in messages[:-1]:
            history.append({
                "role": "user" if msg["role"] == "user" else "model",
                "parts": [msg["content"]]
            })

        chat = self.model.start_chat(history=history)
        last_message = messages[-1]["content"] if messages else ""
        response = chat.send_message(f"{system_prompt}\n\nUser: {last_message}")

        return {
            "message": response.text,
            "role": "assistant",
        }

    async def analyze_room(self, room: Dict) -> Dict[str, Any]:
        if not self.model:
            return {"score": 75, "feedback": ["Good natural light usage", "Consider adding plants for warmth"], "style_match": "Scandinavian"}

        prompt = f"""Analyze this room layout and provide design feedback:
Room data: {json.dumps(room, indent=2)[:2000]}

Respond with ONLY JSON:
{{
  "score": 0-100,
  "strengths": ["strength1"],
  "improvements": ["improvement1"],
  "style_match": "detected style",
  "flow_rating": "excellent|good|fair|poor"
}}"""

        response = self.model.generate_content(prompt)
        return extract_json(response.text)

    # Mock responses for when API key is not available
    def _mock_layout(self, room_type, width, height, style) -> Dict:
        return {
            "furniture_placements": [
                {"name": "Nordic Sofa", "category": "Sofa", "x": 60, "y": 60, "width": 180, "height": 80, "rotation": 0, "color": "#6b7280", "reason": "Central placement maximizes conversation flow"},
                {"name": "Coffee Table", "category": "Table", "x": 90, "y": 170, "width": 90, "height": 50, "rotation": 0, "color": "#94a3b8", "reason": "Centered in front of sofa"},
                {"name": "Floor Lamp", "category": "Lamp", "x": 260, "y": 60, "width": 25, "height": 25, "rotation": 0, "color": "#fbbf24", "reason": "Corner placement for ambient light"},
                {"name": "Bookshelf", "category": "Storage", "x": width - 100, "y": 40, "width": 80, "height": 25, "rotation": 0, "color": "#78350f", "reason": "Along wall for visual depth"},
            ],
            "design_tips": [
                f"Use light natural wood tones to enhance {style} aesthetic",
                "Add a textured area rug under the coffee table",
                "Keep 90cm walkways between furniture pieces",
            ],
            "palette": ["#f5f0e8", "#d4c4a0", "#6b7280", "#4a5568"],
            "summary": f"A balanced {style} {room_type} layout with optimal traffic flow and natural light usage.",
            "tokens_used": 0,
        }

    def _mock_palette(self, style) -> Dict:
        palettes = {
            "Scandinavian": {"name": "Nordic Frost", "colors": [
                {"hex": "#f5f0e8", "name": "Warm White", "usage": "walls"},
                {"hex": "#d4c4a0", "name": "Birch", "usage": "floor"},
                {"hex": "#6b7280", "name": "Slate", "usage": "furniture"},
                {"hex": "#4a5568", "name": "Deep Slate", "usage": "accent"},
                {"hex": "#e8d5b7", "name": "Cream", "usage": "trim"},
            ]},
            "default": {"name": "Modern Neutral", "colors": [
                {"hex": "#f8f6f0", "name": "Ivory", "usage": "walls"},
                {"hex": "#c4a882", "name": "Sand", "usage": "floor"},
                {"hex": "#6171f6", "name": "Aether Blue", "usage": "accent"},
                {"hex": "#2d3748", "name": "Charcoal", "usage": "furniture"},
                {"hex": "#f6d860", "name": "Gold", "usage": "trim"},
            ]},
        }
        palette = palettes.get(style, palettes["default"])
        palette["mood_description"] = f"A {style.lower()} palette that creates calm, balanced spaces"
        palette["complementary_materials"] = ["Natural linen", "Oak wood", "Brushed steel"]
        return palette

    def _mock_furniture_suggest(self, style) -> Dict:
        return {
            "suggestions": [
                {"name": "Accent Rug", "category": "Decoration", "reason": "Grounds the seating area and adds warmth", "placement_hint": "Under coffee table, centered in seating zone", "estimated_dimensions": {"width": 200, "height": 140}},
                {"name": "Floor Lamp", "category": "Lamp", "reason": "Adds ambient lighting and vertical interest", "placement_hint": "Corner beside sofa", "estimated_dimensions": {"width": 30, "height": 30}},
                {"name": "Indoor Plant", "category": "Decoration", "reason": "Brings life and biophilic design elements", "placement_hint": "Near window for natural light", "estimated_dimensions": {"width": 35, "height": 35}},
            ],
            "layout_tips": ["Try rotating the sofa 15° toward the window for better light and flow"],
            "style_notes": f"These additions will strengthen your {style} aesthetic with organic textures and natural elements.",
        }

    def _mock_chat(self, user_message: str) -> Dict:
        return {
            "message": f"Great question! For your room design, I'd suggest focusing on the balance between functionality and aesthetics. Based on your current layout, consider adding a textured accent rug to anchor the seating area, and ensure at least 90cm walkways between major furniture pieces for comfortable movement.",
            "role": "assistant",
        }
