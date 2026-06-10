import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ILead extends Document {
  name: string;
  email: string;
  phone: string;
  organization?: string;
  service: string;
  budget: string;
  timeline: string;
  description: string;
  status: 'new' | 'contacted' | 'in_progress' | 'completed' | 'rejected';
  createdAt: Date;
}

const LeadSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  organization: { type: String, default: '' },
  service: { type: String, required: true },
  budget: { type: String, required: true },
  timeline: { type: String, required: true },
  description: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['new', 'contacted', 'in_progress', 'completed', 'rejected'], 
    default: 'new' 
  },
  createdAt: { type: Date, default: Date.now }
});

const Lead: Model<ILead> = mongoose.models.Lead || mongoose.model<ILead>('Lead', LeadSchema);

export default Lead;
