import crypto from "crypto"
import QRCode from "qrcode"

const QR_SECRET = process.env.QR_HMAC_SECRET!

export function signTicketToken(purchaseId: string): string {
  const payload = `${purchaseId}:${Date.now()}`
  const hmac = crypto.createHmac("sha256", QR_SECRET).update(payload).digest("hex")
  return Buffer.from(`${payload}:${hmac}`).toString("base64url")
}

export function verifyTicketToken(token: string): { purchaseId: string } | null {
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf-8")
    const parts = decoded.split(":")
    if (parts.length !== 3) return null

    const [purchaseId, timestamp, hmac] = parts
    const payload = `${purchaseId}:${timestamp}`
    const expected = crypto.createHmac("sha256", QR_SECRET).update(payload).digest("hex")

    if (!crypto.timingSafeEqual(Buffer.from(hmac), Buffer.from(expected))) return null

    return { purchaseId }
  } catch {
    return null
  }
}

export async function generateQRDataURL(token: string): Promise<string> {
  return QRCode.toDataURL(token, { errorCorrectionLevel: "H", width: 300 })
}
