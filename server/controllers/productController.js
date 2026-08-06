import db from "../db.js";

// Get All Products
export const getProducts = (req, res) => {

    db.query(
        "SELECT * FROM products",
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                products: result
            });

        }
    );

};

// Get Product By ID
export const getProduct = (req, res) => {

    db.query(
        "SELECT * FROM products WHERE id=?",
        [req.params.id],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                product: result[0]
            });

        }
    );

};

// Add Product
export const addProduct = (req, res) => {

    const {

        name,
        description,
        price,
        category,
        stock,
        image

    } = req.body;

    const sql =
        "INSERT INTO products(name,description,price,category,stock,image) VALUES(?,?,?,?,?,?)";

    db.query(

        sql,

        [
            name,
            description,
            price,
            category,
            stock,
            image
        ],

        (err, result) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.message

                });

            }

            res.status(201).json({

                success: true,

                message: "Product Added Successfully"

            });

        }

    );

};

// Update Product
export const updateProduct = (req, res) => {

    const {

        name,
        description,
        price,
        category,
        stock,
        image

    } = req.body;

    const sql =
        "UPDATE products SET name=?,description=?,price=?,category=?,stock=?,image=? WHERE id=?";

    db.query(

        sql,

        [
            name,
            description,
            price,
            category,
            stock,
            image,
            req.params.id
        ],

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.message

                });

            }

            res.json({

                success: true,

                message: "Product Updated"

            });

        }

    );

};

// Delete Product
export const deleteProduct = (req, res) => {

    db.query(

        "DELETE FROM products WHERE id=?",

        [req.params.id],

        (err) => {

            if (err) {

                return res.status(500).json({

                    success: false,

                    message: err.message

                });

            }

            res.json({

                success: true,

                message: "Product Deleted"

            });

        }

    );

};