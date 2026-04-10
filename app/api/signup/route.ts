import { NextRequest, NextResponse } from "next/server";

interface SignupPayload {
  businessName: string;
  fullName: string;
  email: string;
  phone: string;
  password: string;
  agreeToTerms: boolean;
}

export async function POST(request: NextRequest) {
  try {
    const body: SignupPayload = await request.json();

    // Basic server-side validation
    if (!body.businessName || !body.fullName || !body.email || !body.phone || !body.password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (!body.agreeToTerms) {
      return NextResponse.json(
        { error: "You must agree to the terms" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    if (body.password.length < 8) {
      return NextResponse.json(
        { error: "Password must be at least 8 characters" },
        { status: 400 }
      );
    }

    // TODO: Replace with real database / CRM / email integration
    console.log("New signup:", {
      businessName: body.businessName,
      fullName: body.fullName,
      email: body.email,
      phone: body.phone,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json(
      { success: true, message: "Account created successfully" },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
