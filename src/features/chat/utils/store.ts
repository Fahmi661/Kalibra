import { create } from 'zustand';
import type { Attachment, Conversation, Message, ChatRole } from './types';
import { roleConversationsMap } from './data';

type ReplyCursorState = Record<string, number>;

export interface RoleChatState {
  conversations: Conversation[];
  selectedConversationId: string;
  draft: string;
  replyCursor: ReplyCursorState;
}

interface MultiRoleStoreState {
  roles: Record<ChatRole, RoleChatState>;

  selectConversation: (role: ChatRole, id: string) => void;
  setDraft: (role: ChatRole, text: string) => void;
  sendMessage: (role: ChatRole, text: string, attachments?: Attachment[]) => void;
  addIncomingMessage: (role: ChatRole, conversationId: string, message: Message) => void;
  advanceReplyCursor: (role: ChatRole, conversationId: string) => void;
  getActiveConversation: (role: ChatRole) => Conversation | undefined;
}

const buildInitialRoleState = (role: ChatRole): RoleChatState => {
  const convs = roleConversationsMap[role] || [];
  return {
    conversations: convs,
    selectedConversationId: convs[0]?.id ?? '',
    draft: '',
    replyCursor: Object.fromEntries(convs.map((c) => [c.id, 0]))
  };
};

export const useChatStore = create<MultiRoleStoreState>()((set, get) => ({
  roles: {
    admin: buildInitialRoleState('admin'),
    teknisi: buildInitialRoleState('teknisi'),
    pimpinan: buildInitialRoleState('pimpinan'),
    pelapor: buildInitialRoleState('pelapor')
  },

  selectConversation: (role, id) =>
    set((state) => {
      const currentRoleData = state.roles[role];
      if (!currentRoleData) return state;
      return {
        roles: {
          ...state.roles,
          [role]: {
            ...currentRoleData,
            selectedConversationId: id,
            conversations: currentRoleData.conversations.map((c) =>
              c.id === id ? { ...c, unread: 0 } : c
            )
          }
        }
      };
    }),

  setDraft: (role, text) =>
    set((state) => {
      const currentRoleData = state.roles[role];
      if (!currentRoleData) return state;
      return {
        roles: {
          ...state.roles,
          [role]: {
            ...currentRoleData,
            draft: text
          }
        }
      };
    }),

  sendMessage: (role, text, attachments) => {
    const state = get();
    const currentRoleData = state.roles[role];
    if (!currentRoleData) return;

    const timestamp = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit'
    });
    const outgoing: Message = {
      id: 'outgoing-' + Date.now().toString(),
      sender: 'user',
      author: 'Anda',
      text: text.trim(),
      timestamp,
      attachments: attachments?.length ? attachments : undefined
    };

    set({
      roles: {
        ...state.roles,
        [role]: {
          ...currentRoleData,
          draft: '',
          conversations: currentRoleData.conversations.map((c) =>
            c.id === currentRoleData.selectedConversationId
              ? { ...c, messages: [...c.messages, outgoing], unread: 0 }
              : c
          )
        }
      }
    });
  },

  addIncomingMessage: (role, conversationId, message) =>
    set((state) => {
      const currentRoleData = state.roles[role];
      if (!currentRoleData) return state;
      return {
        roles: {
          ...state.roles,
          [role]: {
            ...currentRoleData,
            conversations: currentRoleData.conversations.map((c) => {
              if (c.id !== conversationId) return c;
              const isActive = currentRoleData.selectedConversationId === conversationId;
              return {
                ...c,
                messages: [...c.messages, message],
                unread: isActive ? 0 : c.unread + 1
              };
            })
          }
        }
      };
    }),

  advanceReplyCursor: (role, conversationId) =>
    set((state) => {
      const currentRoleData = state.roles[role];
      if (!currentRoleData) return state;
      return {
        roles: {
          ...state.roles,
          [role]: {
            ...currentRoleData,
            replyCursor: {
              ...currentRoleData.replyCursor,
              [conversationId]: (currentRoleData.replyCursor[conversationId] ?? 0) + 1
            }
          }
        }
      };
    }),

  getActiveConversation: (role) => {
    const currentRoleData = get().roles[role];
    if (!currentRoleData) return undefined;
    return currentRoleData.conversations.find((c) => c.id === currentRoleData.selectedConversationId);
  }
}));

export function useRoleChat(role: ChatRole = 'admin') {
  const store = useChatStore();
  const roleState = store.roles[role] || store.roles.admin;

  return {
    conversations: roleState.conversations,
    selectedConversationId: roleState.selectedConversationId,
    draft: roleState.draft,
    replyCursor: roleState.replyCursor,
    selectConversation: (id: string) => store.selectConversation(role, id),
    setDraft: (text: string) => store.setDraft(role, text),
    sendMessage: (text: string, attachments?: Attachment[]) => store.sendMessage(role, text, attachments),
    addIncomingMessage: (conversationId: string, message: Message) => store.addIncomingMessage(role, conversationId, message),
    advanceReplyCursor: (conversationId: string) => store.advanceReplyCursor(role, conversationId),
    getActiveConversation: () => store.getActiveConversation(role)
  };
}
