
import React, { useEffect, useState } from "react";

import {
    Box,
    Container,
    Grid,
    Typography,
    TextField,
    Button,
    MenuItem
} from "@mui/material";

import RequestQuoteIcon from "@mui/icons-material/RequestQuote";
import SendIcon from "@mui/icons-material/Send";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

import API from "../../config/DataService";
import { toast } from "react-toastify";

import "./requestquote.css";

import { useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getProducts } from "../../redux-toolkit/feature/productApi";
import { addRequestQuote } from "../../redux-toolkit/feature/requestQuote";


const RequestQuote = () => {
    const dispatch = useDispatch();
    const { products } = useSelector((state) => state?.products);
    console.log(products, 'products')
    const [searchParams] = useSearchParams();

    const quoteType = searchParams.get("type") || "Custom";
    const productId = searchParams.get("productId") || "";
    const productName = searchParams.get("productName") || "";
    const [formData, setFormData] = useState({
        customerName: "",
        companyName: "",
        email: "",
        mobile: "",
        productId: productId || "",
        quantity: "",
        size: "",
        material: "",
        gsm: "",
        printing: "",
        handleType: "",
        message: ""
    });
    const [loading, setLoading] = useState(false);


    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };


    const resetForm = () => {
        setFormData({
            customerName: "",
            companyName: "",
            email: "",
            mobile: "",
            productId: "",
            quantity: "",
            size: "",
            material: "",
            gsm: "",
            printing: "",
            handleType: "",
            message: ""
        });
    };


    // Submit Quote Request API
    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            setLoading(true);

            const quoteRequestData = {
                customerName: formData.customerName,
                companyName: formData.companyName,
                email: formData.email,
                mobile: formData.mobile,

                quoteType: quoteType,

                productId:
                    quoteType === "Product"
                        ? formData.productId
                        : formData.productId === "not-listed"
                            ? null
                            : formData.productId || null,

                quantity: Number(formData.quantity),

                message: formData.message,

                customDetails: {
                    size: formData.size,
                    material: formData.material,
                    gsm: formData.gsm,
                    printing: formData.printing,
                    handleType: formData.handleType
                }
            };



            dispatch(addRequestQuote(quoteRequestData))

            resetForm();

        } catch (error) {
            console.error("Quote Request Error:", error);

            toast.error(
                error.response?.data?.message ||
                "Something went wrong"
            );

        } finally {
            setLoading(false);
        }
    };



    useEffect(() => {
        dispatch(getProducts());
    }, [])

    return (

        <Box className="request-quote-section">

            <Container maxWidth="lg">

                <Box className="quote-main-wrapper">

                    {/* LEFT INFORMATION SECTION */}

                    <Box className="quote-info-section">

                        <Box className="quote-info-icon">
                            <RequestQuoteIcon />
                        </Box>

                        <Typography className="quote-info-subtitle">
                            GET YOUR BEST PRICE
                        </Typography>

                        <Typography className="quote-info-title">
                            Request a Quote
                        </Typography>

                        <Typography className="quote-info-description">
                            Looking for quality paper bags at competitive
                            prices? Share your requirements with us and
                            receive a customized quotation.
                        </Typography>

                        <Box className="quote-benefits">

                            {[
                                "Competitive wholesale pricing",
                                "Custom sizes and printing",
                                "Bulk order support",
                                "Quality packaging solutions"
                            ].map((item, index) => {

                                return (

                                    <Box
                                        key={index}
                                        className="quote-benefit-item"
                                    >

                                        <CheckCircleIcon />

                                        <Typography>
                                            {item}
                                        </Typography>

                                    </Box>

                                );

                            })}

                        </Box>

                        <Box className="quote-info-bottom">

                            <Typography>
                                Have questions before ordering?
                            </Typography>

                            <Typography>
                                Contact our team for assistance.
                            </Typography>

                        </Box>

                    </Box>


                    {/* RIGHT QUOTE FORM SECTION */}

                    <Box className="quote-form-section">

                        <Typography className="quote-form-title">
                            Tell Us Your Requirements
                        </Typography>

                        <Typography className="quote-form-description">
                            Fill in the details below to receive your
                            customized price quotation.
                        </Typography>


                        <Box
                            component="form"
                            className="quote-form"
                            onSubmit={handleSubmit}
                        >

                            {/* CUSTOMER INFORMATION */}

                            <Typography className="quote-form-heading">
                                Customer Information
                            </Typography>

                            <Grid container spacing={2}>

                                {/* Customer Name */}

                                <Grid size={{ xs: 12, sm: 6 }}>

                                    <TextField
                                        fullWidth
                                        label="Full Name"
                                        name="customerName"
                                        value={formData.customerName}
                                        onChange={handleChange}
                                        required
                                    />

                                </Grid>


                                {/* Company Name */}

                                <Grid size={{ xs: 12, sm: 6 }}>

                                    <TextField
                                        fullWidth
                                        label="Company Name"
                                        name="companyName"
                                        value={formData.companyName}
                                        onChange={handleChange}
                                    />

                                </Grid>


                                {/* Email */}

                                <Grid size={{ xs: 12, sm: 6 }}>

                                    <TextField
                                        fullWidth
                                        label="Email Address"
                                        name="email"
                                        type="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                    />

                                </Grid>


                                {/* Mobile */}

                                <Grid size={{ xs: 12, sm: 6 }}>

                                    <TextField
                                        fullWidth
                                        label="Phone Number"
                                        name="mobile"
                                        value={formData.mobile}
                                        onChange={handleChange}
                                        required
                                    />

                                </Grid>

                            </Grid>


                            {/* PRODUCT REQUIREMENTS */}

                            <Typography className="quote-form-heading">
                                Product Requirements
                            </Typography>
                            <Grid container spacing={2}>


                                {quoteType === "Product" && (
                                    <Grid size={{ xs: 12, sm: 6 }}>
                                        <TextField
                                            fullWidth
                                            label="Selected Product"
                                            value={productName || ""}
                                            disabled
                                        />
                                    </Grid>
                                )}

                                {quoteType === "Custom" && (
                                    <>
                                        {/* Material */}
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <TextField
                                                select
                                                fullWidth
                                                label="Material"
                                                name="material"
                                                value={formData.material}
                                                onChange={handleChange}
                                            >
                                                <MenuItem value="Kraft Paper">Kraft Paper</MenuItem>
                                                <MenuItem value="Recycled Paper">Recycled Paper</MenuItem>
                                                <MenuItem value="Art Paper">Art Paper</MenuItem>
                                                <MenuItem value="Duplex Paper">Duplex Paper</MenuItem>
                                            </TextField>
                                        </Grid>

                                        {/* GSM */}
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <TextField
                                                select
                                                fullWidth
                                                label="GSM"
                                                name="gsm"
                                                value={formData.gsm}
                                                onChange={handleChange}
                                            >
                                                <MenuItem value="80 GSM">80 GSM</MenuItem>
                                                <MenuItem value="100 GSM">100 GSM</MenuItem>
                                                <MenuItem value="120 GSM">120 GSM</MenuItem>
                                                <MenuItem value="150 GSM">150 GSM</MenuItem>
                                                <MenuItem value="180 GSM">180 GSM</MenuItem>
                                            </TextField>
                                        </Grid>

                                        {/* Handle Type */}
                                        <Grid size={{ xs: 12, sm: 6 }}>
                                            <TextField
                                                select
                                                fullWidth
                                                label="Handle Type"
                                                name="handleType"
                                                value={formData.handleType}
                                                onChange={handleChange}
                                            >
                                                <MenuItem value="Twisted Handle">Twisted Handle</MenuItem>
                                                <MenuItem value="Flat Handle">Flat Handle</MenuItem>
                                                <MenuItem value="Rope Handle">Rope Handle</MenuItem>
                                                <MenuItem value="Die Cut Handle">Die Cut Handle</MenuItem>
                                                <MenuItem value="No Handle">No Handle</MenuItem>
                                            </TextField>
                                        </Grid>
                                    </>
                                )}
                                {/* Quantity */}

                                <Grid size={{ xs: 12, sm: 6 }}>

                                    <TextField
                                        select
                                        fullWidth
                                        label="Required Quantity"
                                        name="quantity"
                                        value={formData.quantity}
                                        onChange={handleChange}
                                        required
                                    >

                                        {[
                                            { label: "500 Bags", value: 500 },
                                            { label: "1000 Bags", value: 1000 },
                                            { label: "2000 Bags", value: 2000 },
                                            { label: "5000 Bags", value: 5000 },
                                            { label: "10000 Bags", value: 10000 }
                                        ].map((item) => (

                                            <MenuItem
                                                key={item.value}
                                                value={item.value}
                                            >
                                                {item.label}
                                            </MenuItem>

                                        ))}

                                    </TextField>

                                </Grid>


                                {/* Bag Size */}

                                <Grid size={{ xs: 12, sm: 6 }}>

                                    <TextField
                                        select
                                        fullWidth
                                        label="Bag Size"
                                        name="size"
                                        value={formData.size}
                                        onChange={handleChange}
                                        required
                                    >

                                        {[
                                            "Small",
                                            "Medium",
                                            "Large",
                                            "Custom Size"
                                        ].map((item) => (

                                            <MenuItem
                                                key={item}
                                                value={item}
                                            >
                                                {item}
                                            </MenuItem>

                                        ))}

                                    </TextField>

                                </Grid>


                                {/* Printing Requirement */}

                                <Grid size={{ xs: 12, sm: 6 }}>

                                    <TextField
                                        select
                                        fullWidth
                                        label="Printing Requirement"
                                        name="printing"
                                        value={formData.printing}
                                        onChange={handleChange}
                                    >

                                        <MenuItem value="Logo Printing">
                                            Logo Printing
                                        </MenuItem>

                                        <MenuItem value="Custom Printing">
                                            Custom Printing
                                        </MenuItem>

                                        <MenuItem value="Without Printing">
                                            Without Printing
                                        </MenuItem>

                                    </TextField>

                                </Grid>


                                {/* Additional Requirements */}

                                <Grid size={{ xs: 12 }}>

                                    <TextField
                                        fullWidth
                                        multiline
                                        rows={4}
                                        label="Additional Requirements"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        placeholder="Tell us about your bag size, design, handle type or other requirements..."
                                    />

                                </Grid>

                            </Grid>


                            {/* SUBMIT BUTTON */}

                            <Button
                                type="submit"
                                variant="contained"
                                fullWidth
                                endIcon={<SendIcon />}
                                className="quote-submit-btn"
                                disabled={loading}
                            >

                                {loading
                                    ? "Submitting..."
                                    : "Submit Quote Request"
                                }

                            </Button>


                            <Typography className="quote-form-note">
                                Our team will review your requirements
                                and contact you with a quotation.
                            </Typography>

                        </Box>

                    </Box>

                </Box>

            </Container>

        </Box>

    );

};




export const ProductQuoteRequest = ({ products }) => {

    return (

        <RequestQuote
            quoteType="Product"
            products={products}
        />

    );

};




export const CustomQuoteRequest = () => {

    return (

        <RequestQuote
            quoteType="Custom"
        />

    );

};


export default ProductQuoteRequest;
