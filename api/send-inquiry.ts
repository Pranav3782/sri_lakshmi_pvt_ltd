import type { IncomingMessage, ServerResponse } from 'node:http';
import { handleSendInquiry } from '../server/sendInquiryHandler';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  await handleSendInquiry(req, res);
}
