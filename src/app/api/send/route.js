import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { email, subject, message } = await req.json();

    if (!email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    console.log("Preparing to send email to:", email);

    // Konfigurasi Nodemailer Transporter
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465, // Gunakan SSL untuk koneksi yang lebih stabil
      secure: true, // Harus true untuk SSL (port 465)
      auth: {
        user: process.env.SMTP_USER, // Email pengirim (harus Gmail)
        pass: process.env.SMTP_PASS, // App Password yang telah dibuat
      },
      tls: {
        rejectUnauthorized: false, // Hindari error SSL di beberapa server
      },
      socketTimeout: 60000, // Timeout 60 detik
      connectionTimeout: 60000, // Timeout 60 detik
    });

    const mailOptions = {
      from: process.env.FROM_EMAIL, // Email pengirim
      to: email, // Email tujuan
      subject: subject,
      text: message,
      html: `<h1>${subject}</h1><p>${message}</p>`,
    };

    console.log("Sending email with options:", mailOptions);
    await transporter.sendMail(mailOptions);

    return NextResponse.json(
      { success: true, message: "Email sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { error: error.message || "Failed to send email" },
      { status: 500 }
    );
  }
}
