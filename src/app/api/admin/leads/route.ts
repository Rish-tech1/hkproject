import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { connectToDatabase, isMockDatabase } from '@/lib/db';
import Lead from '@/models/Lead';
import { getMockLeads } from '@/lib/mockDb';
import { verifyToken } from '@/lib/jwt';

export async function GET(request: Request) {
  try {
    // Auth Check
    const cookieStore = await cookies();
    const token = cookieStore.get('admin_token')?.value;

    if (!token || !verifyToken(token)) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    await connectToDatabase();

    // Query filters from URL search params
    const { searchParams } = new URL(request.url);
    const service = searchParams.get('service') || 'all';
    const status = searchParams.get('status') || 'all';
    const search = searchParams.get('search') || '';

    if (isMockDatabase()) {
      const mockResult = await getMockLeads({ search, service, status });
      return NextResponse.json({
        success: true,
        leads: mockResult.leads,
        metrics: mockResult.metrics,
      });
    }

    const filterQuery: any = {};

    if (service && service !== 'all') {
      filterQuery.service = service;
    }

    if (status && status !== 'all') {
      filterQuery.status = status;
    }

    if (search) {
      filterQuery.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { organization: { $regex: search, $options: 'i' } },
      ];
    }

    const leads = await Lead.find(filterQuery).sort({ createdAt: -1 });

    // Calculate Dashboard metrics
    const totalLeads = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: 'new' });
    const contactedLeads = await Lead.countDocuments({ status: 'contacted' });
    const inProgressLeads = await Lead.countDocuments({ status: 'in_progress' });
    const completedLeads = await Lead.countDocuments({ status: 'completed' });
    
    // Monthly leads calc (simplified for active year)
    const currentYear = new Date().getFullYear();
    const monthlyStats = await Lead.aggregate([
      {
        $match: {
          createdAt: {
            $gte: new Date(`${currentYear}-01-01`),
            $lte: new Date(`${currentYear}-12-31`),
          },
        },
      },
      {
        $group: {
          _id: { $month: '$createdAt' },
          count: { $sum: 1 },
        },
      },
      { $sort: { '_id': 1 } },
    ]);

    const formattedMonthly = Array(12).fill(0);
    monthlyStats.forEach((stat) => {
      formattedMonthly[stat._id - 1] = stat.count;
    });

    return NextResponse.json({
      success: true,
      leads,
      metrics: {
        total: totalLeads,
        new: newLeads,
        contacted: contactedLeads,
        inProgress: inProgressLeads,
        completed: completedLeads,
        monthly: formattedMonthly,
      },
    });
  } catch (error: any) {
    console.error('Error fetching leads:', error);
    return NextResponse.json({ error: 'Server error: ' + error.message }, { status: 500 });
  }
}
