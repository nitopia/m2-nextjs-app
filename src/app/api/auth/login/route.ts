import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(request: NextRequest) {
  try {
    const loginData = await request.json();
    console.log(`Register Data: `, loginData);

    // logic of register to server
    const response = await fetch(
      `${process.env.ISHOP_BASE_URL}/users/user-signup?emailVerified=true`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      },
    );

    const responseData = await response.json();
    const cookieData = cookies();
    const cookieName = "refresh_ishop_token";
    const cookieValue = responseData?.refreshToken;
    (await cookieData).set(cookieName, cookieValue);
    return NextResponse.json(responseData);
  } catch (error) {
    console.log(error);
  }
}
