import { NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';

export async function POST(request) {
    try {
        const body = await request.json();

        const newLead = {
            id: Date.now().toString(),
            ...body,
            submittedAt: new Date().toLocaleString()
        };

        const filePath = path.join(process.cwd(), 'leads.json');

        let existingLeads = [];

        try {
            const fileData = await fs.readFile(filePath, 'utf8');
            existingLeads = JSON.parse(fileData);
        } catch (error) {
        }

        existingLeads.push(newLead);
        await fs.writeFile(filePath, JSON.stringify(existingLeads, null, 2));

        await new Promise((resolve) => setTimeout(resolve, 1000));

        return NextResponse.json(
            { message: "Enquiry saved successfully!", success: true },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error saving lead:", error);
        return NextResponse.json(
            { message: "Failed to submit enquiry.", success: false },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        const filePath = path.join(process.cwd(), 'leads.json');

        const fileData = await fs.readFile(filePath, 'utf8');
        const leads = JSON.parse(fileData);

        return NextResponse.json({ totalLeads: leads.length, leads: leads }, { status: 200 });

    } catch (error) {
        return NextResponse.json({ message: "No leads found yet.", totalLeads: 0, leads: [] }, { status: 200 });
    }
}