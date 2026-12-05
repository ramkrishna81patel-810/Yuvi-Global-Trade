
import React from "react";
import {
    Box,
    Container,
    Typography,
    Button
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import HomeIcon from "@mui/icons-material/Home";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import { useNavigate } from "react-router-dom";
import "./thankyou.css";

const ThankYou = () => {
    const navigate = useNavigate();

    return (
        <Box className="thankyou-section">
            <Container maxWidth="md">

                <Box className="thankyou-card">

                    <Box className="thankyou-icon">
                        <CheckCircleIcon />
                    </Box>

                    <Typography className="thankyou-subtitle">
                        REQUEST RECEIVED
                    </Typography>

                    <Typography className="thankyou-title">
                        Thank You!
                    </Typography>

                    <Typography className="thankyou-heading">
                        Your Quote Request Has Been Submitted Successfully.
                    </Typography>

                    <Typography className="thankyou-description">
                        Thank you for choosing Yuvi Paper Bag.
                        We have received your requirements successfully.
                        Our team will review your request and contact you
                        soon with the best possible quotation.
                    </Typography>

                    <Box className="thankyou-info">

                        <Typography className="thankyou-info-title">
                            What Happens Next?
                        </Typography>

                        <Box className="thankyou-step">
                            <CheckCircleIcon />
                            <Typography>
                                Our team reviews your requirements.
                            </Typography>
                        </Box>

                        <Box className="thankyou-step">
                            <CheckCircleIcon />
                            <Typography>
                                We prepare your customized quotation.
                            </Typography>
                        </Box>

                        <Box className="thankyou-step">
                            <CheckCircleIcon />
                            <Typography>
                                Our team contacts you with the details.
                            </Typography>
                        </Box>

                    </Box>

                    <Box className="thankyou-buttons">

                        <Button
                            variant="contained"
                            startIcon={<HomeIcon />}
                            onClick={() => navigate("/")}
                            className="thankyou-home-btn"
                        >
                            Back to Home
                        </Button>

                        <Button
                            variant="outlined"
                            endIcon={<ArrowForwardIcon />}
                            onClick={() => navigate("/#products")}
                            className="thankyou-product-btn"
                        >
                            Explore Products
                        </Button>

                    </Box>

                    <Typography className="thankyou-footer">
                        Yuvi Paper Bag
                        <span> PACK • PRINT • PROMOTE </span>
                    </Typography>

                </Box>

            </Container>
        </Box>
    );
};

export default ThankYou;
