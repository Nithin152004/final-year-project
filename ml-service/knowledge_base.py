"""
Knowledge base for fertilizer/manure recommendations and production techniques.
Derived from N, P, K levels and crop-specific best practices.
"""

# Fertilizer recommendations based on nutrient deficiency
# Format: (nutrient_low, nutrient_ok, nutrient_high) -> recommendation
NUTRIENT_RANGES = {
    "N": (30, 70, 100),   # low < 30, ok 30-70, high > 70
    "P": (25, 55, 80),
    "K": (25, 45, 80),
}

FERTILIZERS = {
    "N": ["Urea", "Ammonium Sulphate", "DAP (Di-Ammonium Phosphate)", "Compost", "Vermicompost"],
    "P": ["Single Super Phosphate (SSP)", "DAP", "Rock Phosphate", "Bone Meal", "Compost"],
    "K": ["Muriate of Potash (MOP)", "Potassium Sulphate", "Wood Ash", "Vermicompost", "Compost"],
}

# Crop-specific fertilizer schedules (kg/acre approximate)
CROP_FERTILIZER_SCHEDULE = {
    "rice": "Basal: 25 kg N, 25 kg P₂O₅, 25 kg K₂O. Top dressing: 25 kg N at tillering, 25 kg N at panicle initiation.",
    "wheat": "Basal: 40 kg N, 40 kg P₂O₅, 20 kg K₂O. Top dressing: 40 kg N at crown root, 40 kg N at flowering.",
    "mungbean": "Basal: 20 kg N, 40 kg P₂O₅, 20 kg K₂O. Rhizobium inoculation recommended.",
    "tea": "Apply 100-150 kg N, 30-50 kg P₂O₅, 50-80 kg K₂O per hectare in 3-4 splits.",
    "coffee": "Apply 100 kg N, 50 kg P₂O₅, 100 kg K₂O per hectare. Split into pre-monsoon and post-monsoon.",
    "cotton": "Basal: 40 kg N, 40 kg P₂O₅, 20 kg K₂O. Top dressing: 40 kg N at squaring, 40 kg N at flowering.",
    "jute": "Basal: 20 kg N, 20 kg P₂O₅, 20 kg K₂O. Top dressing: 20 kg N at 4-5 leaf stage.",
    "coconut": "Apply 500 g N, 320 g P₂O₅, 1200 g K₂O per palm per year in 4 splits.",
    "papaya": "Apply 200 g N, 200 g P₂O₅, 200 g K₂O per plant per year in 6 splits.",
    "orange": "Apply 500 g N, 250 g P₂O₅, 500 g K₂O per tree per year.",
    "apple": "Apply 700 g N, 350 g P₂O₅, 700 g K₂O per tree per year in 2 splits.",
    "muskmelon": "Basal: 25 kg N, 50 kg P₂O₅, 25 kg K₂O. Top dressing: 25 kg N at vine spread.",
    "watermelon": "Basal: 25 kg N, 50 kg P₂O₅, 25 kg K₂O. Top dressing: 25 kg N at flowering.",
    "grapes": "Apply 100 kg N, 50 kg P₂O₅, 100 kg K₂O per acre. Split in 3 applications.",
    "mango": "Apply 1 kg N, 500 g P₂O₅, 1 kg K₂O per tree per year for bearing trees.",
    "banana": "Apply 200 g N, 50 g P₂O₅, 300 g K₂O per plant. Split in 6-8 applications.",
    "pomegranate": "Apply 600 g N, 250 g P₂O₅, 250 g K₂O per plant per year.",
    "kidneybeans": "Basal: 20 kg N, 40 kg P₂O₅, 20 kg K₂O. Rhizobium inoculation.",
    "chickpea": "Basal: 20 kg N, 40 kg P₂O₅, 20 kg K₂O. Rhizobium inoculation.",
    "lentil": "Basal: 20 kg N, 40 kg P₂O₅, 20 kg K₂O. Rhizobium inoculation.",
    "pigeonpeas": "Basal: 20 kg N, 40 kg P₂O₅, 20 kg K₂O. Rhizobium inoculation.",
    "mothbeans": "Basal: 20 kg N, 40 kg P₂O₅, 20 kg K₂O. Rhizobium inoculation.",
    "blackgram": "Basal: 20 kg N, 40 kg P₂O₅, 20 kg K₂O. Rhizobium inoculation.",
    "maize": "Basal: 40 kg N, 40 kg P₂O₅, 20 kg K₂O. Top dressing: 40 kg N at knee-high, 40 kg N at tasseling.",
    "default": "Apply balanced NPK based on soil test. General: 40-60 kg N, 40-60 kg P₂O₅, 20-40 kg K₂O per acre.",
}

# Production techniques for yield improvement
PRODUCTION_TECHNIQUES = {
    "rice": [
        "System of Rice Intensification (SRI): Wider spacing, less water, organic matter.",
        "Direct Seeded Rice (DSR): Saves water, reduces labor, early maturity.",
        "Integrated Nutrient Management: Combine chemical + organic fertilizers.",
        "Proper water management: Alternate wetting and drying (AWD) saves 25-30% water.",
        "Use certified seeds and line transplanting for uniform stand.",
    ],
    "wheat": [
        "Zero tillage / conservation agriculture for moisture retention.",
        "Timely sowing: Optimum window for higher yield.",
        "Crop residue management: Mulching improves soil health.",
        "Integrated pest management (IPM) to reduce chemical use.",
        "Split application of nitrogen for better uptake.",
    ],
    "mungbean": ["Intercropping with maize/sorghum.", "Rhizobium inoculation.", "Timely sowing post monsoon.", "Short duration varieties for multiple crops."],
    "cotton": ["High-density planting (HDPS).", "Drip irrigation for water efficiency.", "IPM for bollworm control.", "Bt cotton for pest resistance."],
    "maize": ["High-density planting.", "Drip fertigation.", "Timely weeding and earthing.", "Hybrid varieties for higher yield."],
    "coffee": ["Shade management.", "Mulching to retain moisture.", "Pruning for productivity.", "Intercropping with pepper/banana."],
    "jute": ["Line sowing for uniform stand.", "Retting in clean water.", "Timely harvesting at 120-150 days."],
    "default": [
        "Soil health: Regular soil testing and balanced fertilization.",
        "Seed: Use certified/hybrid seeds.",
        "Irrigation: Drip or sprinkler for water efficiency.",
        "Crop rotation: Break pest cycles, improve soil.",
        "Integrated Pest Management: Reduce chemical dependency.",
    ],
}


def get_fertilizer_recommendations(N: float, P: float, K: float, crop: str) -> dict:
    """Recommend fertilizers based on soil nutrient levels and crop."""
    low_n, low_p, low_k = [], [], []
    if N < NUTRIENT_RANGES["N"][0]:
        low_n = FERTILIZERS["N"]
    if P < NUTRIENT_RANGES["P"][0]:
        low_p = FERTILIZERS["P"]
    if K < NUTRIENT_RANGES["K"][0]:
        low_k = FERTILIZERS["K"]

    recommendations = []
    if low_n:
        recommendations.append({"nutrient": "Nitrogen (N)", "deficiency": "Low", "suggested": low_n[:3]})
    if low_p:
        recommendations.append({"nutrient": "Phosphorus (P)", "deficiency": "Low", "suggested": low_p[:3]})
    if low_k:
        recommendations.append({"nutrient": "Potassium (K)", "deficiency": "Low", "suggested": low_k[:3]})

    if not recommendations:
        recommendations.append({
            "nutrient": "All nutrients",
            "deficiency": "Adequate",
            "suggested": ["Maintain with compost/vermicompost for soil health"],
        })

    schedule = CROP_FERTILIZER_SCHEDULE.get(crop.lower(), CROP_FERTILIZER_SCHEDULE["default"])
    return {
        "soil_analysis": {"N": N, "P": P, "K": K},
        "deficiencies": recommendations,
        "crop_schedule": schedule,
    }


def get_production_techniques(crop: str) -> list[str]:
    """Return best production techniques for the crop."""
    return PRODUCTION_TECHNIQUES.get(crop.lower(), PRODUCTION_TECHNIQUES["default"])
