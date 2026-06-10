import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { connectToDatabase, isMockDatabase } from '@/lib/db';
import Lead from '@/models/Lead';
import { updateMockLead, deleteMockLead } from '@/lib/mockDb';
import { verifyToken } from '@/lib/jwt';

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Auth Check
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token')?.value;

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    const { status } = await request.json();

    if (!status || !['new', 'contacted', 'in_progress', 'completed', 'rejected'].includes(status)) {
      return NextResponse.json({ error: 'Invalid lead status.' }, { status: 400 });
    }

    await connectToDatabase();

    let updatedLead;
    if (isMockDatabase()) {
      updatedLead = await updateMockLead(id, status);
    } else {
      updatedLead = await Lead.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      );
    }

    if (!updatedLead) {
      return NextResponse.json({ error: 'Lead not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, lead: updatedLead });
  } catch (error: any) {
    console.error('Error updating lead:', error);
    return NextResponse.json({ error: 'Server error: ' + error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Auth Check
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token')?.value;

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    await connectToDatabase();

    let success;
    if (isMockDatabase()) {
      success = await deleteMockLead(id);
    } else {
      const deletedLead = await Lead.findByIdAndDelete(id);
      success = !!deletedLead;
    }

    if (!success) {
      return NextResponse.json({ error: 'Lead not found.' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Lead deleted successfully.' });
  } catch (error: any) {
    console.error('Error deleting lead:', error);
    return NextResponse.json({ error: 'Server error: ' + error.message }, { status: 500 });
  }
}
