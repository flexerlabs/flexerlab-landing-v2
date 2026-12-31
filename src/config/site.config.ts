export const siteConfig = {
    frontendUrl: process.env.FRONTEND_URL,
    backendUrl: process.env.BACKEND_URL,
    mail: {
        host: process.env.NODEMAILER_HOST,
        port: process.env.NODEMAILER_PORT,
        userName: process.env.NODEMAILER_USERNAME,
        password: process.env.NODEMAILER_PASSWORD
    },
    google: {
        gtm: process.env.GOOGLE_TAG_MANAGER,
    },
    meeting: {
        meetingLink: process.env.MEETING_LINK,
        calLink: process.env.NEXT_PUBLIC_CAL_LINK,
    }
}