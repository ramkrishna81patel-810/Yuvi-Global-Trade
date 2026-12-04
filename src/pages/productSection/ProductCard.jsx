
import React from "react";
import { Box, Typography, Button } from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

const ProductCard = ({ product }) => {
  
    return (
        <Box className="product-card">

            <Box className="product-image-wrapper">

                <img
                    src={`${process.env.REACT_APP_IMAGE_URL}${product.image}`}
                    alt={product.Productname}
                    className="product-image"
                />

                <span className="product-category">
                    {product.category}
                </span>

            </Box>

            <Box className="product-card-content">

                <Typography className="product-card-title">
                    {product.Productname}
                </Typography>

                <Typography className="product-card-description">
                    {product.description}
                </Typography>

                <Button
                    href={`/products/${product.id}`}
                    className="product-details-btn"
                    endIcon={<ArrowForwardIcon />}
                >
                    View Details
                </Button>

            </Box>

        </Box>
    );
};

export default ProductCard;
