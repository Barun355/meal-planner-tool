import { google } from "googleapis";
import { clientEmail, privateKey } from "./constant";
import { GoogleAuth } from "google-auth-library";


if (clientEmail === undefined || privateKey === undefined) {
    throw new Error("Google Sheet credentials are not set in environment variables.");
}

export const auth = new GoogleAuth({
    credentials: {
        client_email: clientEmail,
        private_key: privateKey
    },
    scopes: ["https://www.googleapis.com/auth/spreadsheets.readonly"]
})


export const sheets = google.sheets({
    version: "v4",
    auth
});
