"use client";

import { useState, useEffect, useCallback } from "react";
import { WizardSteps } from "@/components/channels/wizard-steps";
import { ConnectionStatus } from "@/components/channels/connection-status";
import { Button } from "@/components/ui/button";
import {
  Phone,
  ArrowLeft,
  Loader2,
  CheckCircle2,
  RefreshCw,
  QrCode,
  PartyPopper,
  Smartphone,
} from "lucide-react";
import Link from "next/link";

const steps = [
  { title: "QR Code", description: "Scan to link" },
  { title: "Connecting", description: "Establishing session" },
  { title: "Done", description: "Live" },
];

export default function WhatsAppSetupPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [qrCode, setQrCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [sessionStatus, setSessionStatus] = useState<"disconnected" | "connecting" | "connected">("disconnected");
  const [phoneNumber, setPhoneNumber] = useState("");

  const generateQR = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/channels/whatsapp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "qr" }),
      });
      const data = await res.json();
      if (data.qrCode) {
        setQrCode(data.qrCode);
        setSessionStatus("disconnected");
      }
    } catch {
      // handle error
    } finally {
      setLoading(false);
    }
  }, []);

  // Poll for connection status
  useEffect(() => {
    if (currentStep !== 0 && currentStep !== 1) return;
    if (!qrCode) return;

    const interval = setInterval(async () => {
      try {
        const res = await fetch("/api/channels/whatsapp", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "status" }),
        });
        const data = await res.json();
        if (data.connected) {
          setSessionStatus("connected");
          setPhoneNumber(data.phone || "");
          setCurrentStep(2);
          clearInterval(interval);
        } else if (data.connecting) {
          setSessionStatus("connecting");
          setCurrentStep(1);
        }
      } catch {
        // ignore polling errors
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [qrCode, currentStep]);

  useEffect(() => {
    generateQR();
  }, [generateQR]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <Link href="/channels" className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Back to Channels
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
          <Phone className="w-5 h-5 text-emerald-400" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white">Connect WhatsApp</h1>
          <p className="text-sm text-zinc-400">Link your WhatsApp account via QR code</p>
        </div>
      </div>

      <WizardSteps steps={steps} currentStep={currentStep} onStepClick={setCurrentStep} />

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        {/* Step 1: QR Code */}
        {currentStep === 0 && (
          <div className="space-y-4 text-center">
            <Smartphone className="w-10 h-10 text-emerald-400 mx-auto" />
            <h2 className="text-lg font-semibold text-white">Scan QR Code</h2>
            <p className="text-sm text-zinc-400 max-w-sm mx-auto">
              Open WhatsApp on your phone → Settings → Linked Devices → Link a Device
            </p>
            <div className="rounded-lg bg-white p-4 w-56 h-56 mx-auto flex items-center justify-center">
              {loading ? (
                <Loader2 className="w-8 h-8 text-zinc-400 animate-spin" />
              ) : qrCode ? (
                <img src={qrCode} alt="WhatsApp QR Code" className="w-full h-full object-contain" />
              ) : (
                <QrCode className="w-16 h-16 text-zinc-300" />
              )}
            </div>
            <Button variant="outline" onClick={generateQR} disabled={loading} className="border-zinc-700 text-zinc-300">
              <RefreshCw className={`w-3.5 h-3.5 mr-1.5 ${loading ? "animate-spin" : ""}`} />
              Refresh QR Code
            </Button>
            <ConnectionStatus status={sessionStatus === "connecting" ? "connecting" : "disconnected"} label="Waiting for scan..." />
          </div>
        )}

        {/* Step 2: Connecting */}
        {currentStep === 1 && (
          <div className="text-center py-8 space-y-4">
            <Loader2 className="w-12 h-12 text-emerald-400 mx-auto animate-spin" />
            <h2 className="text-lg font-semibold text-white">Establishing Connection</h2>
            <p className="text-sm text-zinc-400">QR code scanned! Setting up your WhatsApp session...</p>
            <ConnectionStatus status="connecting" />
          </div>
        )}

        {/* Step 3: Done */}
        {currentStep === 2 && (
          <div className="text-center py-6 space-y-4">
            <PartyPopper className="w-14 h-14 text-emerald-400 mx-auto" />
            <h2 className="text-xl font-bold text-white">WhatsApp Connected!</h2>
            <p className="text-zinc-400 text-sm">Your agent is now receiving WhatsApp messages.</p>
            {phoneNumber && <ConnectionStatus status="connected" label={phoneNumber} />}

            <div className="rounded-lg bg-zinc-800/50 p-4 text-left space-y-2 max-w-sm mx-auto">
              <h3 className="text-sm font-medium text-zinc-300">Session Management</h3>
              <p className="text-xs text-zinc-500">
                If your phone disconnects, the session will automatically attempt to reconnect.
                You can also manually reconnect from this page.
              </p>
              <Button variant="outline" size="sm" className="border-zinc-700 text-zinc-400 w-full">
                <RefreshCw className="w-3 h-3 mr-1.5" /> Force Reconnect
              </Button>
            </div>

            <div className="pt-2">
              <Link href="/channels">
                <Button className="bg-violet-600 hover:bg-violet-700 text-white">Back to Channels</Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
