import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: { channel: string } }
) {
  const { channel } = params;
  const validChannels = ["telegram", "whatsapp", "discord", "signal", "slack"];

  if (!validChannels.includes(channel)) {
    return NextResponse.json({ ok: false, error: "Invalid channel" }, { status: 400 });
  }

  try {
    // TODO: In production:
    // 1. Look up channel config in database
    // 2. Remove webhook / revoke OAuth tokens / disconnect session
    // 3. Delete channel config from database
    // 4. Notify the agent that the channel was disconnected

    switch (channel) {
      case "telegram": {
        // Remove webhook via Telegram API
        // const config = await db.channel.findFirst({ where: { type: "telegram", userId } });
        // await fetch(`https://api.telegram.org/bot${config.token}/deleteWebhook`);
        break;
      }
      case "whatsapp": {
        // Destroy WhatsApp session
        // await whatsappClient.destroy();
        break;
      }
      case "discord": {
        // Revoke bot token or leave guild
        break;
      }
      case "slack": {
        // Revoke OAuth token
        // await fetch("https://slack.com/api/auth.revoke", { ... });
        break;
      }
      case "signal": {
        // Unlink Signal device
        break;
      }
    }

    // TODO: await db.channel.delete({ where: { type: channel, userId } });

    return NextResponse.json({ ok: true, message: `${channel} disconnected` });
  } catch (error) {
    return NextResponse.json({ ok: false, error: "Failed to disconnect" }, { status: 500 });
  }
}
