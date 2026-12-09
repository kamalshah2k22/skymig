import type { InquiryMessage } from "./types";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Plain-text and simple HTML versions of an enquiry email. */
export function renderInquiry(m: InquiryMessage) {
  const rows: Array<[string, string]> = [
    ["Name", m.fullName],
    ["Email", m.email],
    ["Phone", `${m.phoneCode} ${m.phone}`],
    ["Country of residence", m.residence],
    ["Preferred office", m.officeName ?? "Any office"],
    ["Service", m.categoryName],
    ["Destination", m.destinationName],
    ["Received", m.receivedAt],
  ];
  const subject = `Website enquiry: ${m.categoryName}, ${m.destinationName} (${m.fullName})`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nMessage:\n${m.message}\n`;
  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td style="color:#5b6068">${escape(k)}</td><td>${escape(v)}</td></tr>`)
    .join(
      "",
    )}</table><p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escape(m.message)}</p>`;
  return { subject, text, html };
}
