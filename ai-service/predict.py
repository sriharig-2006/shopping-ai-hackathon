import joblib

model = joblib.load("models/category_model.pkl")
vectorizer = joblib.load("models/vectorizer.pkl")


def predict_category(product_name):
    product_vector = vectorizer.transform([product_name])
    category = model.predict(product_vector)[0]
    return category


if __name__ == "__main__":
    product = input("Enter Product Name: ")

    prediction = predict_category(product)

    print("Predicted Category:", prediction)