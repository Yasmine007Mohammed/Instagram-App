import 'dotenv/config';
import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: process.env.EMAIL_PORT,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD
    }
});

const sendEmail = async ({ email, subject, html }) => {
    await transporter.sendMail({
        from: `Instagram <${process.env.EMAIL_USER}>`,
        to: email,
        subject,
        html,
    });
};

export default sendEmail;