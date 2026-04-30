import nodemailer from "nodemailer";
import ejs from "ejs";
import { SendEmailOption } from "@/interface/sendEmail.interface";
import path from "path";

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_SENDER_SMTP_HOST,
    secure: true,
    auth: {
        user: process.env.EMAIL_SENDER_SMTP_USER,
        pass: process.env.EMAIL_SENDER_SMTP_PASS,
    },
    port: Number(process.env.EMAIL_SENDER_SMTP_PORT),
});

export const sendEmail = async ({
    subject,
    templateData,
    to,
    templateName,

}: SendEmailOption) => {
    try {
        const templatePath = path.resolve(
            process.cwd(),
            `src/app/templates/${templateName}.ejs`,
        );
        const html = await ejs.renderFile(templatePath, templateData);
        await transporter.sendMail({
            from: process.env.EMAIL_SENDER_SMTP_FROM,
            to: to,
            subject: subject,
            html: html,

        });

    } catch (error: any) {
        console.log("Email Sending Error", error.message);

    }
};