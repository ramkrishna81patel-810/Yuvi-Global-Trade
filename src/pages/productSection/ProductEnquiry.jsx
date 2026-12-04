import React, { useState } from "react";
import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Paper
} from "@mui/material";
import { useParams, useNavigate } from "react-router-dom";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { productEnquiry } from "../../redux-toolkit/feature/productApi";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";

const ProductEnquiry = () => {

    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        customerName: "",
        companyName: "",
        email: "",
        mobile: "",
        quantity: "",
        message: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const enquiryData = {
            ...formData,
            productId: id
        };

        const response = dispatch(productEnquiry(enquiryData)).unwrap()
            .then((response) => {
                console.log("Enquiry Response:", response);
                if (response.status == 201) {
                    toast.success("Enquiry submitted successfully!");
                    navigate('/')

                }
            })
            .catch((error) => {
                console.log("Enquiry Error:", error);
                toast.error(error);
            });


    };

    return (
        <Box className="enquiry-page">

            <Container maxWidth="lg">

                <Button
                    className="enquiry-back-btn"
                    startIcon={<ArrowBackIcon />}
                    onClick={() => navigate(-1)}
                >
                    Back to Products
                </Button>

                <Box className="enquiry-wrapper">

                    {/* Left Information Section */}
                    <Box className="enquiry-info">

                        <Typography className="enquiry-tag">
                            YUVI PAPER BAG
                        </Typography>

                        <Typography className="enquiry-info-title">
                            Let's Discuss Your Packaging Needs
                        </Typography>

                        <Typography className="enquiry-info-description">
                            Interested in our paper bags? Share your requirements
                            with us. Our team will contact you with the best
                            packaging solutions.
                        </Typography>

                        <Box className="enquiry-info-item">
                            <span>01</span>
                            <Typography>Tell us about your requirements</Typography>
                        </Box>

                        <Box className="enquiry-info-item">
                            <span>02</span>
                            <Typography>Receive a customized quotation</Typography>
                        </Box>

                        <Box className="enquiry-info-item">
                            <span>03</span>
                            <Typography>Get the right packaging solution</Typography>
                        </Box>

                    </Box>

                    {/* Right Form Section */}
                    <Paper className="enquiry-form-card" elevation={0}>

                        <Typography className="enquiry-form-title">
                            Product Enquiry
                        </Typography>

                        <Typography className="enquiry-form-subtitle">
                            Please fill in your details below.
                        </Typography>

                        <form onSubmit={handleSubmit}>

                            <Box className="enquiry-form-grid">

                                <TextField
                                    fullWidth
                                    label="Customer Name"
                                    name="customerName"
                                    value={formData.customerName}
                                    onChange={handleChange}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    label="Company Name (Optional)"
                                    name="companyName"
                                    value={formData.companyName}
                                    onChange={handleChange}
                                />

                                <TextField
                                    fullWidth
                                    label="Email Address"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    label="Mobile Number"
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    required
                                />

                                <TextField
                                    fullWidth
                                    label="Quantity"
                                    name="quantity"
                                    type="number"
                                    value={formData.quantity}
                                    onChange={handleChange}
                                    required
                                    className="enquiry-quantity-field"

                                />

                                <TextField
                                    fullWidth
                                    label="Message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    multiline
                                    rows={4}
                                    className="enquiry-message-field"
                                />

                            </Box>

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                className="enquiry-submit-btn"
                            >
                                Submit Enquiry
                                {/* <ArrowForwardIcon /> */}
                            </Button>

                        </form>

                    </Paper>

                </Box>

            </Container>

        </Box>
    );
};

export default ProductEnquiry;