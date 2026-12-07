
import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import {
    Box,
    Button,
    CircularProgress,
    Container,
    Paper,
    Typography,
    Alert
} from "@mui/material";

import CheckOutlinedIcon from "@mui/icons-material/CheckOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";

import "./requestquote.css";

import { useDispatch } from "react-redux";
import { getQuotes, selectEmailReponseAction } from "../../redux-toolkit/feature/requestQuote";


const QuoteResponse = () => {

    const dispatch = useDispatch();

    const { token } = useParams();
    const [searchParams] = useSearchParams();

    const action = searchParams.get("action");

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [quote, setQuote] = useState(null);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // GET PUBLIC QUOTATION
    useEffect(() => {

        const fetchQuote = async () => {

            try {
                setLoading(true);
                setError("");

                const response = await dispatch(
                    getQuotes(token)
                ).unwrap();

                // Check your thunk's returned response structure
                setQuote(response.data);

            } catch (err) {

                setError(
                    err?.message ||
                    err?.data?.message ||
                    "Quotation link is invalid or expired."
                );

            } finally {
                setLoading(false);
            }
        };

        if (token) {
            fetchQuote();
        } else {
            setError("Quotation token is missing.");
            setLoading(false);
        }

    }, [token, dispatch]);


    // ACCEPT / REJECT QUOTATION
    const handleResponse = async (selectedAction) => {

        try {

            setSubmitting(true);
            setError("");
            setMessage("");

            const response = await dispatch(
                selectEmailReponseAction({
                    selectedAction,
                    token
                })
            ).unwrap();

            setMessage(response.message || "Your response was submitted.");

            setQuote((prev) => ({
                ...prev,
                status: selectedAction === "accept"
                    ? "Accepted"
                    : "Rejected"
            }));

        } catch (err) {

            setError(
                err?.message ||
                err?.data?.message ||
                "Unable to submit your response."
            );

        } finally {

            setSubmitting(false);

        }
    };


    if (loading) {
        return (
            <Box className="quote-response-loading">
                <CircularProgress />
                <Typography>Loading quotation...</Typography>
            </Box>
        );
    }


    if (error && !quote) {
        return (
            <Container maxWidth="sm" className="quote-response-container">
                <Paper className="quote-response-card">
                    <Alert severity="error">{error}</Alert>
                </Paper>
            </Container>
        );
    }


    if (!quote) return null;


    const alreadyResponded = [
        "Accepted",
        "Rejected"
    ].includes(quote.status);


    return (

        <Container maxWidth="sm" className="quote-response-container">

            <Paper elevation={0} className="quote-response-card">

                {/* BRAND */}
                <Box className="quote-response-brand">

                    <Typography variant="h5">
                        YUVI PAPER BAG
                    </Typography>

                    <Typography variant="body2">
                        PACK • PRINT • PROMOTE
                    </Typography>

                </Box>


                <Typography
                    variant="h5"
                    className="quote-response-title"
                >
                    Quotation Response
                </Typography>


                <Typography className="quote-response-subtitle">
                    Please review your quotation and confirm your decision.
                </Typography>


                {error && <Alert severity="error">{error}</Alert>}

                {message && <Alert severity="success">{message}</Alert>}


                {/* QUOTATION DETAILS */}
                <Box className="quote-response-details">

                    <Box className="quote-detail-row">
                        <Typography>Product</Typography>
                        <strong>
                            {quote.productName || "Custom Product"}
                        </strong>
                    </Box>


                    <Box className="quote-detail-row">
                        <Typography>Quantity</Typography>
                        <strong>{quote.quantity}</strong>
                    </Box>


                    <Box className="quote-detail-row">
                        <Typography>Unit Price</Typography>
                        <strong>
                            {quote.currency} {quote.unitPrice}
                        </strong>
                    </Box>


                    <Box className="quote-detail-row quote-total">
                        <Typography>Total Amount</Typography>
                        <strong>
                            {quote.currency} {quote.totalAmount}
                        </strong>
                    </Box>


                    <Box className="quote-detail-row">
                        <Typography>Valid Until</Typography>
                        <strong>
                            {quote.validUntil
                                ? new Date(quote.validUntil).toLocaleDateString("en-IN")
                                : "Not specified"}
                        </strong>
                    </Box>

                </Box>


                {/* RESPONSE BUTTONS */}
                {alreadyResponded ? (

                    <Alert
                        severity={
                            quote.status === "Accepted"
                                ? "success"
                                : "info"
                        }
                    >
                        You have already {quote.status.toLowerCase()} this quotation.
                    </Alert>

                ) : (

                    <>

                        <Typography className="quote-confirm-text">

                            {action === "accept"
                                ? "You selected Accept. Please confirm your decision below."
                                : action === "reject"
                                    ? "You selected Reject. Please confirm your decision below."
                                    : "Choose whether you want to accept or reject this quotation."}

                        </Typography>


                        <Box className="quote-response-actions">

                            <Button
                                variant="contained"
                                color="success"
                                startIcon={<CheckOutlinedIcon />}
                                disabled={submitting}
                                onClick={() => handleResponse("accept")}
                            >
                                {submitting
                                    ? "Submitting..."
                                    : "Confirm Accept"}
                            </Button>


                            <Button
                                variant="contained"
                                color="error"
                                startIcon={<CancelOutlinedIcon />}
                                disabled={submitting}
                                onClick={() => handleResponse("reject")}
                            >
                                {submitting
                                    ? "Submitting..."
                                    : "Confirm Reject"}
                            </Button>

                        </Box>

                    </>

                )}

            </Paper>

        </Container>

    );
};

export default QuoteResponse;
