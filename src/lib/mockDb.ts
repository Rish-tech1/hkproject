import fs from 'fs/promises';
import path from 'path';

const mockFilePath = path.join(process.cwd(), 'src', 'lib', 'mock-data.json');

interface Lead {
  _id: string;
  name: string;
  email: string;
  phone: string;
  organization?: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  status: 'new' | 'contacted' | 'in_progress' | 'completed' | 'rejected';
  createdAt: string;
}

interface Contact {
  _id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

interface MockDataSchema {
  leads: Lead[];
  contacts: Contact[];
}

async function readMockData(): Promise<MockDataSchema> {
  try {
    const data = await fs.readFile(mockFilePath, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist, return empty structure
    const defaultStructure: MockDataSchema = { leads: [], contacts: [] };
    await fs.writeFile(mockFilePath, JSON.stringify(defaultStructure, null, 2));
    return defaultStructure;
  }
}

async function writeMockData(data: MockDataSchema): Promise<void> {
  await fs.writeFile(mockFilePath, JSON.stringify(data, null, 2));
}

export async function createMockLead(data: any): Promise<Lead> {
  const db = await readMockData();
  const newLead: Lead = {
    _id: 'mock_lead_' + Math.random().toString(36).substring(2, 11),
    name: data.name,
    email: data.email,
    phone: data.phone,
    organization: data.organization || '',
    service: data.service,
    budget: data.budget,
    timeline: data.timeline,
    description: data.description,
    status: 'new',
    createdAt: new Date().toISOString()
  };
  db.leads.push(newLead);
  await writeMockData(db);
  return newLead;
}

export async function getMockLeads(filters: { search?: string; service?: string; status?: string } = {}): Promise<{
  leads: Lead[];
  metrics: { total: number; new: number; contacted: number; inProgress: number; completed: number; monthly: number[] };
}> {
  const db = await readMockData();
  let filtered = [...db.leads];

  if (filters.service && filters.service !== 'all') {
    filtered = filtered.filter(l => l.service === filters.service);
  }

  if (filters.status && filters.status !== 'all') {
    filtered = filtered.filter(l => l.status === filters.status);
  }

  if (filters.search) {
    const s = filters.search.toLowerCase();
    filtered = filtered.filter(
      l =>
        l.name.toLowerCase().includes(s) ||
        l.email.toLowerCase().includes(s) ||
        l.description.toLowerCase().includes(s) ||
        (l.organization && l.organization.toLowerCase().includes(s))
    );
  }

  // Sort descending by date
  filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  // Metrics
  const total = db.leads.length;
  const newCount = db.leads.filter(l => l.status === 'new').length;
  const contacted = db.leads.filter(l => l.status === 'contacted').length;
  const inProgress = db.leads.filter(l => l.status === 'in_progress').length;
  const completed = db.leads.filter(l => l.status === 'completed').length;

  const monthly = Array(12).fill(0);
  db.leads.forEach(l => {
    const m = new Date(l.createdAt).getMonth();
    monthly[m] = (monthly[m] || 0) + 1;
  });

  return {
    leads: filtered,
    metrics: {
      total,
      new: newCount,
      contacted,
      inProgress,
      completed,
      monthly
    }
  };
}

export async function updateMockLead(id: string, status: string): Promise<Lead | null> {
  const db = await readMockData();
  const idx = db.leads.findIndex(l => l._id === id);
  if (idx === -1) return null;
  db.leads[idx].status = status as any;
  await writeMockData(db);
  return db.leads[idx];
}

export async function deleteMockLead(id: string): Promise<boolean> {
  const db = await readMockData();
  const initialLen = db.leads.length;
  db.leads = db.leads.filter(l => l._id !== id);
  await writeMockData(db);
  return db.leads.length < initialLen;
}

export async function createMockContact(data: any): Promise<Contact> {
  const db = await readMockData();
  const newContact: Contact = {
    _id: 'mock_contact_' + Math.random().toString(36).substring(2, 11),
    name: data.name,
    email: data.email,
    message: data.message,
    createdAt: new Date().toISOString()
  };
  db.contacts.push(newContact);
  await writeMockData(db);
  return newContact;
}
