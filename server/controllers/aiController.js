import axios from "axios";

export const predictCategory = async (req, res) => {
  try {
    const { product_name } = req.body;

    const response = await axios.post(
      "http://localhost:8000/predict-category",
      {
        product_name,
      }
    );

    res.json(response.data);

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.response?.data?.detail || error.message,
    });
  }
};