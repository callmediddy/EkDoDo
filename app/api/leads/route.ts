import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/validation";
import { sendToSheetsWebhook } from "@/lib/sheets";
import { supabase } from "@/lib/supabase";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const lead = leadSchema.parse(body);

    const payload = {
      ...lead,
      createdAt: new Date().toISOString()
    };

    const tasks: Promise<unknown>[] = [sendToSheetsWebhook(payload)];

    if (supabase) {
      tasks.push(
        Promise.resolve(
          supabase.from("leads").insert([
            {
              full_name: lead.fullName,
              phone: lead.phone,
              email: lead.email || null,
              intent: lead.intent,
              property_type: lead.propertyType,
              budget: lead.budget || null,
              locality: lead.locality || null,
              message: lead.message || null,
              source: lead.source || null
            }
          ])
        )
      );
    }

    const results = await Promise.allSettled(tasks);
    const hasFailure = results.some(
      (result) => result.status === "rejected"
    );

    if (hasFailure) {
      console.error("Lead capture error", results);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid lead payload.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
