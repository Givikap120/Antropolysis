import random
from typing import Literal

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, PositiveFloat

app = FastAPI(title="Antropolysis")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://givikap120.github.io"],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)

Measurement = Literal[
    "height", "weight", "shoulders", "waist", "hips", "wrist",
    "neck", "chest", "foot", "arm", "thigh", "calf",
]


class AnalysisRequest(BaseModel):
    measurements: dict[Measurement, PositiveFloat] = Field(min_length=1)


def predict(measurements):
    weights = {name: random.random() + 0.01 for name in measurements}
    total = sum(weights.values())
    shares = {name: weight / total * 1000 for name, weight in weights.items()}

    # Distribute tenths of a percent so the displayed shares add up to 100%.
    units = {name: int(share) for name, share in shares.items()}
    remaining = 1000 - sum(units.values())
    by_remainder = sorted(shares, key=lambda name: shares[name] - units[name], reverse=True)
    for name in by_remainder[:remaining]:
        units[name] += 1

    contributions = [{"id": name, "units": value} for name, value in units.items()]
    contributions.sort(key=lambda item: item["units"], reverse=True)
    return {"score": random.randint(0, 1000) / 1000, "contributions": contributions}


@app.post("/api/analysis")
def analyze(request: AnalysisRequest):
    return predict(request.measurements)
