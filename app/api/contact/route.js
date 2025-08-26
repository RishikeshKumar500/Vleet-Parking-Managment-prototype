// app/api/contact/route.js

export async function POST(req) {
  try {
    const body = await req.json();

    // ✅ Log the request body to server console
    console.log("📩 New contact form submission:", body);

    // Here you could send an email, save to DB, etc.
    return new Response(
      JSON.stringify({ success: true, message: "Form received" }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("❌ Error in contact route:", error);

    return new Response(
      JSON.stringify({ success: false, message: "Internal Server Error" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
 