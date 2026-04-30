"use server"
import { sendEmail } from '../utils/email'

interface FormData {
    name: string;
    email: string;
    phone: string;
    company: string | undefined;
    message: string;
}

const SendEmailServer = async ({ formData }: { formData: FormData }) => {
    try {
        await sendEmail({
            to: process.env.EMAIL_SENDER_SMTP_TO as string,
            subject: "Contact Form",
            templateName: "contact",
            templateData: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                company: formData.company,
                message: formData.message,
            }
        })
    } catch (error: any) {
        console.error(error.message);
    }
}

export default SendEmailServer