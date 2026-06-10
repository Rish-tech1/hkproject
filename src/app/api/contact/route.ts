import { NextResponse } from 'next/server';
import { connectToDatabase, isMockDatabase } from '@/lib/db';
import Contact from '@/models/Contact';
import { createMockContact } from '@/lib/mockDb';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required.' }, { status: 400 });
    }

    await connectToDatabase();

    let newContact;
    if (isMockDatabase()) {
      newContact = await createMockContact({ name, email, message });
    } else {
      newContact = await Contact.create({
        name,
        email,
        message,
      });
    }

    // NodeMailer Notification Email Config
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = parseInt(process.env.SMTP_PORT || '587');
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpFrom = process.env.SMTP_FROM || 'noreply@hkconsultancy.org';
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@hkconsultancy.org';

    if (smtpHost && smtpUser && smtpPass) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465, // true for 465, false for others
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        // Email options to admin
        const mailOptions = {
          from: smtpFrom,
          to: adminEmail,
          subject: `New Contact Form Inquiry: ${name}`,
          text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
          html: `
            <h3>New General Inquiry</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          `,
        };

        await transporter.sendMail(mailOptions);
      } catch (emailError) {
        console.error('SMTP Email Error (contact API):', emailError);
      }
    } else {
      console.log('--- MOCK EMAIL OUTBOX ---');
      console.log(`To: ${adminEmail}`);
      console.log(`From: ${smtpFrom}`);
      console.log(`Subject: New Contact Form Inquiry from ${name}`);
      console.log(`Content: ${message}`);
      console.log('-------------------------');
    }

    return NextResponse.json({ success: true, contact: newContact }, { status: 201 });
  } catch (error: any) {
    console.error('Error handling contact submit:', error);
    return NextResponse.json({ error: 'Server error: ' + error.message }, { status: 500 });
  }
}
