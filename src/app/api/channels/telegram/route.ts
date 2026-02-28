import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action, token } = body;

  if (!token) {
    return NextResponse.json({ ok: false, error: "Token is required" }, { status: 400 });
  }

  try {
    if (action === "validate") {
      // Validate bot token via Telegram API
      const res = await fetch(`https://api.telegram.org/bot${token}/getMe`);
      const data = await res.json();

      if (!data.ok) {
        return NextResponse.json({ ok: false, error: "Invalid bot token" });
      }

      return NextResponse.json({
        ok: true,
        bot: {
          username: data.result.username,
          name: data.result.first_name,
        },
      });
    }

    if (action === "webhook") {
      // Set webhook URL for the bot
      const webhookUrl = `${process.env.NEXT_PUBLIC_APP_URL || "https://app.cloudlaunch.io"}/api/webhook/telegram/${token.split(":")[0]}`;

      const res = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: webhookUrl }),
      });
      const data = await res.json();

      if (!data.ok) {
        return NextResponse.json({ ok: false, error: "Failed to set webhook" });
      }

      // TODO: Save channel config to database
      return NextResponse.json({ ok: true, webhookUrl });
    }

    if (action === "test") {
      // Get bot info to send a test message (would need a chat_id in production)
      const res = await fetch(`https://api.telegram.org/bot${token}/getMe`);
      const data = await res.json();

      if (!data.ok) {
        return NextResponse.json({ ok: false, error: "Bot validation failed" });
      }

      // In production, send to a stored chat_id or the admin's chat
      // For now, just confirm the bot is accessible
      return NextResponse.json({ ok: true, message: "Bot is reachable" });
    }

    return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
