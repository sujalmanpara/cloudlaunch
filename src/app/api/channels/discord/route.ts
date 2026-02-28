import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { action, token, guildId, code } = body;

  try {
    if (action === "callback") {
      // Handle OAuth callback — exchange code for access token
      const tokenRes = await fetch("https://discord.com/api/oauth2/token", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          client_id: process.env.DISCORD_CLIENT_ID || "",
          client_secret: process.env.DISCORD_CLIENT_SECRET || "",
          code: code || "",
          grant_type: "authorization_code",
          redirect_uri: `${process.env.NEXT_PUBLIC_APP_URL}/api/channels/discord/callback`,
        }),
      });

      const tokenData = await tokenRes.json();
      if (tokenData.error) {
        return NextResponse.json({ ok: false, error: tokenData.error_description });
      }

      // TODO: Store access token + refresh token in database
      return NextResponse.json({ ok: true, accessToken: tokenData.access_token });
    }

    if (action === "guilds") {
      // Fetch bot's guilds
      if (!token) return NextResponse.json({ ok: false, error: "Token required" }, { status: 400 });

      const res = await fetch("https://discord.com/api/v10/users/@me/guilds", {
        headers: { Authorization: `Bot ${token}` },
      });
      const guilds = await res.json();

      return NextResponse.json({
        ok: true,
        guilds: Array.isArray(guilds)
          ? guilds.map((g: any) => ({ id: g.id, name: g.name, icon: g.icon, memberCount: g.approximate_member_count }))
          : [],
      });
    }

    if (action === "test") {
      // Send a test message to the first text channel in the guild
      if (!token || !guildId) {
        return NextResponse.json({ ok: false, error: "Token and guildId required" }, { status: 400 });
      }

      // Get channels
      const channelsRes = await fetch(`https://discord.com/api/v10/guilds/${guildId}/channels`, {
        headers: { Authorization: `Bot ${token}` },
      });
      const channels = await channelsRes.json();
      const textChannel = Array.isArray(channels) ? channels.find((c: any) => c.type === 0) : null;

      if (!textChannel) {
        return NextResponse.json({ ok: false, error: "No text channel found" });
      }

      // Send message
      const msgRes = await fetch(`https://discord.com/api/v10/channels/${textChannel.id}/messages`, {
        method: "POST",
        headers: {
          Authorization: `Bot ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: "🚀 CloudLaunch agent connected! This is a test message." }),
      });

      if (!msgRes.ok) {
        return NextResponse.json({ ok: false, error: "Failed to send test message" });
      }

      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ ok: false, error: "Unknown action" }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ ok: false, error: "Internal server error" }, { status: 500 });
  }
}
