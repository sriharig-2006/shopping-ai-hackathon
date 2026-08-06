from fastapi import FastAPI
from pydantic import BaseModel
from predict import predict_category

app = FastAPI(
    title="Shopping AI Service",
    description="Smart Category Prediction API",
    version="1.0.0"
)

class ProductRequest(BaseModel):
    product_name: str

@app.get("/")
def home():
    return {"message": "Shopping AI Service is Running Successfully!"}

@app.get("/health")
def health():
    return {"status": "Healthy"}

@app.post("/predict-category")
def predict(request: ProductRequest):

    category = predict_category(request.product_name)

    return {
        "product_name": request.product_name,
        "predicted_category": category
    }