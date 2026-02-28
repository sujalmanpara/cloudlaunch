"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { BarChart3, Globe, Activity, TrendingUp, Zap } from "lucide-react";

// Mock data — replace with real API calls
const apiCallsData = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(Date.now() - (29 - i) * 86400000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  }),
  calls: Math.floor(Math.random() * 5000) + 1000,
}));

const channelData = [
  { name: "Telegram", usage: 45, color: "bg-blue-500" },
  { name: "Discord", usage: 30, color: "bg-indigo-500" },
  { name: "WhatsApp", usage: 20, color: "bg-green-500" },
  { name: "API", usage: 5, color: "bg-orange-500" },
];

const topAgents = [
  { name: "Support Bot", calls: 12450, uptime: 99.9 },
  { name: "Sales Assistant", calls: 8320, uptime: 99.5 },
  { name: "Data Collector", calls: 6100, uptime: 98.2 },
  { name: "Notifier", calls: 3200, uptime: 99.8 },
  { name: "Translator", calls: 1850, uptime: 97.5 },
];

const geoData = [
  { country: "United States", percentage: 35 },
  { country: "India", percentage: 22 },
  { country: "Germany", percentage: 12 },
  { country: "United Kingdom", percentage: 9 },
  { country: "Brazil", percentage: 7 },
  { country: "Others", percentage: 15 },
];

const uptimeHeatmap = Array.from({ length: 7 }, () =>
  Array.from({ length: 24 }, () => Math.random())
);
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("30d");
  const maxCalls = Math.max(...apiCallsData.map((d) => d.calls));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">Agent performance and usage insights</p>
        </div>
        <Select value={period} onValueChange={setPeriod}>
          <SelectTrigger className="w-[140px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">Last 7 days</SelectItem>
            <SelectItem value="30d">Last 30 days</SelectItem>
            <SelectItem value="90d">Last 90 days</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { title: "Total API Calls", value: "142.5K", change: "+12.5%", icon: Zap },
          { title: "Avg Uptime", value: "99.2%", change: "+0.3%", icon: Activity },
          { title: "Active Agents", value: "8", change: "+2", icon: BarChart3 },
          { title: "Regions", value: "12", change: "+3", icon: Globe },
        ].map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-green-500">{stat.change} from last period</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* API Calls Chart */}
      <Card>
        <CardHeader>
          <CardTitle>API Calls</CardTitle>
          <CardDescription>Total API calls over the last 30 days</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-end gap-1 h-[200px]">
            {apiCallsData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
                <div className="absolute -top-8 hidden group-hover:block bg-popover text-popover-foreground text-xs px-2 py-1 rounded shadow z-10">
                  {d.calls.toLocaleString()}
                </div>
                <div
                  className="w-full bg-primary/80 hover:bg-primary rounded-t transition-colors"
                  style={{ height: `${(d.calls / maxCalls) * 100}%` }}
                />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-muted-foreground">
            <span>{apiCallsData[0].date}</span>
            <span>{apiCallsData[apiCallsData.length - 1].date}</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Uptime Heatmap */}
        <Card>
          <CardHeader>
            <CardTitle>Uptime Heatmap</CardTitle>
            <CardDescription>Agent availability by day and hour</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-1">
              {uptimeHeatmap.map((row, dayIdx) => (
                <div key={dayIdx} className="flex items-center gap-1">
                  <span className="w-8 text-xs text-muted-foreground">{days[dayIdx]}</span>
                  <div className="flex gap-0.5 flex-1">
                    {row.map((val, hourIdx) => (
                      <div
                        key={hourIdx}
                        className="flex-1 h-4 rounded-sm"
                        style={{
                          backgroundColor: `hsl(142, 76%, ${20 + val * 40}%)`,
                          opacity: 0.3 + val * 0.7,
                        }}
                        title={`${days[dayIdx]} ${hourIdx}:00 — ${(val * 100).toFixed(0)}%`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>12am</span>
              <span>6am</span>
              <span>12pm</span>
              <span>6pm</span>
              <span>11pm</span>
            </div>
          </CardContent>
        </Card>

        {/* Channel Usage */}
        <Card>
          <CardHeader>
            <CardTitle>Channel Usage</CardTitle>
            <CardDescription>Message distribution by platform</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {channelData.map((ch) => (
              <div key={ch.name} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>{ch.name}</span>
                  <span className="text-muted-foreground">{ch.usage}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <div
                    className={`h-full rounded-full ${ch.color}`}
                    style={{ width: `${ch.usage}%` }}
                  />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Geographic Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Geographic Distribution</CardTitle>
            <CardDescription>Where your users are located</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {geoData.map((g) => (
              <div key={g.country} className="flex items-center justify-between">
                <span className="text-sm">{g.country}</span>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${g.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-8 text-right">
                    {g.percentage}%
                  </span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Agents */}
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Agents</CardTitle>
            <CardDescription>By total API calls</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {topAgents.map((agent, i) => (
                <div key={agent.name} className="flex items-center gap-3">
                  <span className="text-lg font-bold text-muted-foreground w-6">
                    {i + 1}
                  </span>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <span className="font-medium text-sm">{agent.name}</span>
                      <span className="text-sm text-muted-foreground">
                        {agent.calls.toLocaleString()} calls
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Badge variant="outline" className="text-xs">
                        {agent.uptime}% uptime
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
