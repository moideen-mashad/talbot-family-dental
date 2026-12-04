function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function shell({ title, preheader, content, siteUrl }) {
  return `<!doctype html>
<html lang="en">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head>
  <body style="margin:0;background:#f2f6f9;color:#18384b;font-family:Arial,Helvetica,sans-serif">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f2f6f9;padding:32px 12px">
      <tr><td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="width:100%;max-width:600px;background:#fff;border:1px solid #dce6ed;border-radius:16px;overflow:hidden">
          <tr><td style="padding:24px 32px;background:#fff;border-bottom:1px solid #e4edf3">
            <a href="${escapeHtml(siteUrl)}" style="display:inline-block;text-decoration:none">
              <img src="${escapeHtml(siteUrl)}/images/talbot-logo.png" width="180" alt="Talbot Family Dental" style="display:block;width:180px;max-width:100%;height:auto;border:0">
            </a>
          </td></tr>
          <tr><td style="padding:30px 32px 12px">
            <p style="margin:0 0 8px;color:#1776ae;font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase">Talbot Family Dental</p>
            <h1 style="margin:0;color:#0c3853;font-size:26px;line-height:1.25">${escapeHtml(title)}</h1>
          </td></tr>
          <tr><td style="padding:8px 32px 32px;font-size:15px;line-height:1.6">${content}</td></tr>
          <tr><td style="padding:20px 32px;background:#f7fafc;border-top:1px solid #e4edf3;color:#526b7a;font-size:13px;line-height:1.6">
            798 Talbot Street, London, ON &middot;
            <a href="tel:+15196730279" style="color:#0c3853;font-weight:700;text-decoration:none">519-673-0279</a><br>
            <a href="${escapeHtml(siteUrl)}" style="color:#1776ae;text-decoration:none">Visit our website</a>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`;
}

function detailRows(details) {
  return details
    .map(
      ([label, value]) => `<tr>
        <td style="padding:10px 12px;border-bottom:1px solid #e6edf2;color:#607582;font-size:13px;vertical-align:top">${escapeHtml(label)}</td>
        <td style="padding:10px 12px;border-bottom:1px solid #e6edf2;color:#18384b;font-size:14px;font-weight:600;vertical-align:top;overflow-wrap:anywhere">${escapeHtml(value || "Not provided")}</td>
      </tr>`,
    )
    .join("");
}

export function createAdminEmail(booking, siteUrl) {
  const content = `<p style="margin:0 0 20px">A new appointment request was submitted through the website. This is a <strong>request only</strong>; the preferred time has not been confirmed.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2eaf0;border-radius:10px;border-collapse:separate;border-spacing:0;overflow:hidden">
      ${detailRows([
        ["Name", booking.name],
        ["Phone", booking.phone],
        ["Email", booking.email],
        ["Service", booking.visit],
        ["Preferred date", booking.readableDate],
        ["Preferred time", booking.time],
        ["Additional note", booking.notes],
        ["Submitted", booking.submittedAt],
        ["Request ID", booking.submissionId],
      ])}
    </table>
    <p style="margin:20px 0 0"><a href="mailto:${escapeHtml(booking.email)}" style="display:inline-block;padding:12px 18px;border-radius:999px;background:#1776ae;color:#fff;font-weight:700;text-decoration:none">Reply to ${escapeHtml(booking.name)}</a></p>`;

  return {
    subject: `New appointment request: ${booking.visit}`,
    html: shell({
      title: "New appointment request",
      preheader: `${booking.name} requested ${booking.visit}.`,
      content,
      siteUrl,
    }),
    text: [
      "New appointment request — Talbot Family Dental",
      "",
      "This is a request only; the preferred time has not been confirmed.",
      `Name: ${booking.name}`,
      `Phone: ${booking.phone}`,
      `Email: ${booking.email}`,
      `Service: ${booking.visit}`,
      `Preferred date: ${booking.readableDate}`,
      `Preferred time: ${booking.time}`,
      `Additional note: ${booking.notes || "Not provided"}`,
      `Submitted: ${booking.submittedAt}`,
      `Request ID: ${booking.submissionId}`,
    ].join("\n"),
  };
}

export function createCustomerEmail(booking, siteUrl) {
  const content = `<p style="margin:0 0 16px">Hello ${escapeHtml(booking.name)},</p>
    <p style="margin:0 0 20px">Thank you for contacting Talbot Family Dental. We have received your appointment request and our reception team will follow up with you.</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid #e2eaf0;border-radius:10px;border-collapse:separate;border-spacing:0;overflow:hidden">
      ${detailRows([
        ["Service", booking.visit],
        ["Preferred date", booking.readableDate],
        ["Preferred time", booking.time],
      ])}
    </table>
    <p style="margin:20px 0 0;padding:14px 16px;border-radius:10px;background:#edf5fb;color:#284d63"><strong>Please note:</strong> this is not a confirmed appointment. We will contact you to confirm availability.</p>
    <p style="margin:20px 0 0">If you need immediate assistance, call <a href="tel:+15196730279" style="color:#1776ae;font-weight:700;text-decoration:none">519-673-0279</a>.</p>`;

  return {
    subject: "We received your appointment request",
    html: shell({
      title: "Thank you for reaching out",
      preheader: "Your appointment request is with our reception team.",
      content,
      siteUrl,
    }),
    text: [
      `Hello ${booking.name},`,
      "",
      "Thank you for contacting Talbot Family Dental. We have received your appointment request and our reception team will follow up with you.",
      "",
      `Service: ${booking.visit}`,
      `Preferred date: ${booking.readableDate}`,
      `Preferred time: ${booking.time}`,
      "",
      "This is not a confirmed appointment. We will contact you to confirm availability.",
      "For immediate assistance, call 519-673-0279.",
    ].join("\n"),
  };
}
