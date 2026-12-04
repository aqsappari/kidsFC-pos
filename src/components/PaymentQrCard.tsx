"use client";

import React from "react";
import { QRCodeSVG } from "qrcode.react";

export const PAYMENT_METHODS = [
  "cash",
  "gcash",
  "maya",
  "maribank",
  "bdo",
  "pnb",
] as const;

export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

const QR_CONFIG: Record<
  Exclude<PaymentMethod, "cash">,
  {
    label: string;
    payload: string;
    cardClass: string;
    subtextClass: string;
    badgeClass: string;
    accountLabel: string;
  }
> = {
  gcash: {
    label: "GCash",
    payload: process.env.NEXT_PUBLIC_GCASH_QR_PAYLOAD || "",
    cardClass: "bg-[#007DFE] text-white",
    subtextClass: "text-blue-100",
    badgeClass: "bg-white/15 text-white",
    accountLabel: "AH**D QU**I S.",
  },
  maya: {
    label: "Maya",
    payload: process.env.NEXT_PUBLIC_MAYA_QR_PAYLOAD || "",
    cardClass: "bg-emerald-700 text-white",
    subtextClass: "text-emerald-100",
    badgeClass: "bg-white/15 text-white",
    accountLabel: "KALMI SAPPARI",
  },
  maribank: {
    label: "MariBank",
    payload: process.env.NEXT_PUBLIC_MARIBANK_QR_PAYLOAD || "",
    cardClass: "bg-orange-600 text-white",
    subtextClass: "text-orange-100",
    badgeClass: "bg-white/15 text-white",
    accountLabel: "KALMI S.",
  },
  bdo: {
    label: "BDO",
    payload: process.env.NEXT_PUBLIC_BDO_QR_PAYLOAD || "",
    cardClass: "bg-[#003087] text-amber-300",
    subtextClass: "text-blue-100",
    badgeClass: "bg-white/15 text-white",
    accountLabel: "KidsFoodCafe",
  },
  pnb: {
    label: "PNB",
    payload: process.env.NEXT_PUBLIC_PNB_QR_PAYLOAD || "",
    cardClass: "bg-sky-800 text-white",
    subtextClass: "text-sky-100",
    badgeClass: "bg-white/15 text-white",
    accountLabel: "kalmiPNB",
  },
};

interface PaymentQrCardProps {
  method: string;
  subtotal: number;
  compact?: boolean;
}

export function PaymentQrCard({
  method,
  subtotal,
  compact = false,
}: PaymentQrCardProps) {
  if (method === "cash") return null;

  const key = method as Exclude<PaymentMethod, "cash">;
  const config = QR_CONFIG[key];
  if (!config) return null;

  const envVarName = `NEXT_PUBLIC_${key.toUpperCase()}_QR_PAYLOAD`;

  return (
    <div
      className={`mt-3 rounded-2xl flex flex-col items-center text-center shadow-sm animate-in fade-in duration-150 ${
        compact ? "p-3" : "p-3.5"
      } ${config.cardClass}`}
    >
      <span className="text-[11px] font-extrabold tracking-wide uppercase mb-2">
        Scan to Pay via {config.label}
      </span>

      {config.payload ? (
        <div className="bg-white p-2.5 rounded-xl shadow-xs">
          <QRCodeSVG
            value={config.payload}
            size={compact ? 135 : 150}
            level="M"
            marginSize={1}
          />
        </div>
      ) : (
        <div className="bg-white/15 px-3 py-4 rounded-xl text-[11px] font-medium">
          Missing <code>{envVarName}</code> in env
        </div>
      )}

      <p className="text-[11px] font-extrabold mt-2 tracking-wide">
        {config.accountLabel}
      </p>
      {subtotal > 0 && (
        <p
          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full mt-1.5 ${config.badgeClass}`}
        >
          Order Total: ₱{subtotal.toFixed(2)}
        </p>
      )}
    </div>
  );
}