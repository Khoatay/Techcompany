export const siteContact = {
  channels: {
    email: '',
    zalo: 'https://zalo.me/0986001195',
    telegram: '',
  },
};

export type FormKind = 'problem' | 'contact' | 'notify';

export interface FormField {
  name: string;
  type: 'text' | 'textarea' | 'select' | 'email';
  required?: boolean;
}

export const formFields: Record<FormKind, FormField[]> = {
  problem: [
    { name: 'industry', type: 'text', required: true },
    { name: 'size', type: 'select', required: true },
    { name: 'task', type: 'textarea', required: true },
    { name: 'currentTool', type: 'text', required: true },
    { name: 'hours', type: 'select', required: true },
    { name: 'budget', type: 'select', required: true },
    { name: 'email', type: 'email' },
  ],
  contact: [
    { name: 'name', type: 'text', required: true },
    { name: 'reply', type: 'text', required: true },
    { name: 'topic', type: 'select', required: true },
    { name: 'message', type: 'textarea', required: true },
  ],
  notify: [{ name: 'email', type: 'email', required: true }],
};
