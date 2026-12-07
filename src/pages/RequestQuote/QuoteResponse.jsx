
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



        <Box className="quote-response-page">

            <Container maxWidth="md" className="quote-response-container">

                <Paper elevation={0} className="quote-response-card">

                    {/* BRAND */}
                    <Box className="quote-response-brand">
                        <Box className="quote-brand-icon">
                            <CheckOutlinedIcon />
                        </Box>

                        <Typography variant="h5">
                            YUVI PAPER BAG
                        </Typography>

                        <Typography variant="body2">
                            PACK • PRINT • PROMOTE
                        </Typography>
                    </Box>

                    {/* HEADING */}
                    <Box className="quote-response-heading">
                        <Typography variant="h4" className="quote-response-title">
                            Quotation Details
                        </Typography>

                        <Typography className="quote-response-subtitle">
                            Please review your quotation carefully and confirm your decision.
                        </Typography>
                    </Box>

                    {error && (
                        <Alert severity="error" className="quote-response-alert">
                            {error}
                        </Alert>
                    )}

                    {message && (
                        <Alert severity="success" className="quote-response-alert">
                            {message}
                        </Alert>
                    )}

                    {/* QUOTATION DETAILS */}
                    {quote && (
                        <Box className="quote-response-details">

                            <Box className="quote-details-heading">
                                <Typography variant="h6">
                                    Your Quotation Summary
                                </Typography>

                                <span className="quote-status-badge">
                                    {quote.status}
                                </span>
                            </Box>

                            <Box className="quote-detail-row">
                                <Typography>Product Name</Typography>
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

                            <Box className="quote-detail-row">
                                <Typography>Valid Until</Typography>
                                <strong>
                                    {quote.validUntil
                                        ? new Date(quote.validUntil).toLocaleDateString("en-IN")
                                        : "Not specified"}
                                </strong>
                            </Box>

                            <Box className="quote-total-box">
                                <Typography>Total Amount</Typography>
                                <Typography className="quote-total-amount">
                                    {quote.currency} {quote.totalAmount}
                                </Typography>
                            </Box>

                            {quote.notes && (
                                <Box className="quote-notes">
                                    <Typography variant="subtitle2">
                                        Additional Notes
                                    </Typography>
                                    <Typography variant="body2">
                                        {quote.notes}
                                    </Typography>
                                </Box>
                            )}

                        </Box>
                    )}

                    {/* RESPONSE */}
                    {alreadyResponded ? (

                        <Box className="quote-response-success">
                            <CheckOutlinedIcon />

                            <Typography variant="h6">
                                {quote?.status === "Accepted"
                                    ? "Quotation Accepted!"
                                    : "Quotation Rejected"}
                            </Typography>

                            <Typography>
                                {quote?.status === "Accepted"
                                    ? "Thank you for accepting our quotation. Our team will contact you for the next steps."
                                    : "Your response has been recorded. Thank you for your time."}
                            </Typography>
                        </Box>

                    ) : (

                        <Box className="quote-confirm-section">

                            <Typography className="quote-confirm-title">
                                Confirm Your Decision
                            </Typography>

                            <Typography className="quote-confirm-text">
                                {action === "accept"
                                    ? "You selected Accept. Please confirm your decision below."
                                    : action === "reject"
                                        ? "You selected Reject. Please confirm your decision below."
                                        : "Please choose whether you want to accept or reject this quotation."}
                            </Typography>

                            <Box className="quote-response-actions">

                                <Button
                                    variant="contained"
                                    className="quote-accept-btn"
                                    startIcon={<CheckOutlinedIcon />}
                                    disabled={submitting || quote?.status !== "Sent"}
                                    onClick={() => handleResponse("accept")}
                                >
                                    {submitting ? "Submitting..." : "Confirm Accept"}
                                </Button>

                                <Button
                                    variant="outlined"
                                    className="quote-reject-btn"
                                    startIcon={<CancelOutlinedIcon />}
                                    disabled={submitting || quote?.status !== "Sent"}
                                    onClick={() => handleResponse("reject")}
                                >
                                    {submitting ? "Submitting..." : "Confirm Reject"}
                                </Button>

                            </Box>
                        </Box>
                    )}

                    {/* FOOTER */}
                    <Box className="quote-response-footer">
                        <Typography>
                            Thank you for choosing Yuvi Paper Bag.
                        </Typography>

                        <Typography>
                            © {new Date().getFullYear()} Yuvi Paper Bag. All Rights Reserved.
                        </Typography>
                    </Box>

                </Paper>

            </Container>

        </Box>



    );
};

export default QuoteResponse;
