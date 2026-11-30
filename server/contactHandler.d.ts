import type { IncomingMessage, ServerResponse } from 'http';

export function handleContactRequest(req: IncomingMessage, res: ServerResponse): Promise<void>;
