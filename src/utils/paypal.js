import axios from "axios";

/**
 * Generates a PayPal Access Token using Client ID and Secret.
 * This token is required for every subsequent call to the PayPal API.
 */
export const getPayPalAccessToken = async () => {
    try {
        const { PAYPAL_CLIENT_ID, PAYPAL_SECRET, PAYPAL_API_URL } = process.env;

        if (!PAYPAL_CLIENT_ID || !PAYPAL_SECRET) {
            throw new Error("PayPal credentials missing in .env file");
        }

        // 1. Prepare "Basic Auth" credentials
        // We must encode "ID:Secret" into a Base64 string
        const auth = Buffer.from(`${PAYPAL_CLIENT_ID}:${PAYPAL_SECRET}`).toString("base64");

        // 2. Request the token from PayPal
        const response = await axios({
            url: `${PAYPAL_API_URL}/v1/oauth2/token`,
            method: "post",
            data: "grant_type=client_credentials",
            headers: {
                Authorization: `Basic ${auth}`,
                "Content-Type": "application/x-www-form-urlencoded",
            },
        });

        return response.data.access_token;
    } catch (error) {
        console.error("PAYPAL_AUTH_ERROR:", error.response ? error.response.data : error.message);
        throw new Error("Failed to authenticate with PayPal");
    }
};