import { NextResponse } from 'next/server';
import { connectToDatabase, isMockDatabase } from '@/lib/db';
import Lead from '@/models/Lead';
import { createMockLead } from '@/lib/mockDb';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, organization, service, budget, timeline, description } = body;

    // Validation
    if (!name || !email || !phone || !service || !budget || !timeline || !description) {
      return NextResponse.json({ error: 'Please provide all required fields.' }, { status: 400 });
    }

    await connectToDatabase();

    let newLead;
    if (isMockDatabase()) {
      newLead = await createMockLead(body);
    } else {
      newLead = await Lead.create({
        name,
        email,
        phone,
        organization: organization || '',
        service,
        budget,
        timeline,
        description,
        status: 'new',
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
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        // 1. Send Alert to Admin
        await transporter.sendMail({
          from: smtpFrom,
          to: adminEmail,
          subject: `🚨 New Lead Received: ${name} (${service})`,
          text: `New lead details:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nOrganization: ${organization}\nService: ${service}\nBudget: ${budget}\nTimeline: ${timeline}\nDescription: ${description}`,
          html: `
            <h2>New Project Consultation Request</h2>
            <table border="1" cellpadding="8" style="border-collapse: collapse; width: 100%; max-width: 600px;">
              <tr><td><strong>Full Name</strong></td><td>${name}</td></tr>
              <tr><td><strong>Email</strong></td><td>${email}</td></tr>
              <tr><td><strong>Phone</strong></td><td>${phone}</td></tr>
              <tr><td><strong>Organization</strong></td><td>${organization || 'None'}</td></tr>
              <tr><td><strong>Service</strong></td><td>${service}</td></tr>
              <tr><td><strong>Budget Range</strong></td><td>${budget}</td></tr>
              <tr><td><strong>Timeline</strong></td><td>${timeline}</td></tr>
              <tr><td><strong>Description</strong></td><td>${description.replace(/\n/g, '<br>')}</td></tr>
            </table>
          `,
        });

        // 2. Send Confirmation to Client
        await transporter.sendMail({
          from: smtpFrom,
          to: email,
          subject: `Confirmation: We received your consultation request - HK Consultancy`,
          text: `Dear ${name},\n\nThank you for reaching out to HK Consultancy. We have received your project details for "${service}" and are currently reviewing them.\n\nAn expert consultant will contact you within 24 hours to schedule a free brief consultation.\n\nBest regards,\nHK Consultancy Team`,
          html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; max-width: 600px; color: #333;">
              <h2 style="color: #0f172a;">Request Confirmed</h2>
              <p>Dear <strong>${name}</strong>,</p>
              <p>Thank you for submitting your project requirements to <strong>HK Consultancy</strong>. We have successfully received your request for <strong>${service}</strong>.</p>
              <p>Our expert technical and academic advisory team is currently reviewing your details. We will reach out to you at this email address within <strong>24 hours</strong> to discuss the next steps and set up your free consultation.</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="font-size: 0.9rem; color: #666;">This is an automated confirmation of receipt. Please do not reply directly to this email.</p>
              <p>Best regards,<br><strong>HK Consultancy Team</strong></p>
            </div>
          `,
        });
      } catch (emailError) {
        console.error('SMTP Email Error (leads API):', emailError);
      }
    } else {
      console.log('--- MOCK EMAIL OUTBOX (LEAD SUBMIT) ---');
      console.log(`[Admin Alert] To: ${adminEmail} | Subject: New Lead - ${name}`);
      console.log(`[Client Confirmation] To: ${email} | Subject: Confirmation`);
      console.log('---------------------------------------');
    }

    return NextResponse.json({ success: true, lead: newLead }, { status: 201 });
  } catch (error: any) {
    console.error('Error handling lead submit:', error);
    return NextResponse.json({ error: 'Server error: ' + error.message }, { status: 500 });
  }
}
export async function GET() {
  // Public Endpoint to check lead count if needed
  try {
    await connectToDatabase();
    let count;
    if (isMockDatabase()) {
      const { leads } = await import('@/lib/mockDb').then(m => m.getMockLeads());
      count = leads.length;
    } else {
      count = await Lead.countDocuments();
    }
    return NextResponse.json({ totalLeads: count });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
