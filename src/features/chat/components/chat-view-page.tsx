'use client';

import { Messenger } from './messenger';
import type { ChatRole } from '../utils/types';

interface ChatViewPageProps {
  userRole?: ChatRole;
  role?: ChatRole;
}

export default function ChatViewPage({ userRole, role = 'admin' }: ChatViewPageProps) {
  const activeRole = userRole || role;
  return (
    <div className='flex min-h-0 flex-1 px-4 py-2 md:px-6'>
      <Messenger role={activeRole} />
    </div>
  );
}
