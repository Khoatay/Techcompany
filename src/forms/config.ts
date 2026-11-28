export const siteContact = {
  channels: {
    email: '',
    zalo: 'https://zalo.me/0986001195',
    telegram: '',
  },
};

/** Forms posted to the server instead of composing a Zalo message. */
export const formEndpoints: Partial<Record<FormKind, string>> = { problem: '/api/ke-vit-nghe' };

export type FormKind = 'problem' | 'contact' | 'notify';

export interface FormField {
  name: string;
  type: 'text' | 'textarea' | 'select' | 'email' | 'checkbox';
  required?: boolean;
}

export const formFields: Record<FormKind, FormField[]> = {
  problem: [
    { name: 'industry', type: 'select', required: true },
    { name: 'industryOther', type: 'text' },
    { name: 'size', type: 'select' },
    { name: 'task', type: 'textarea', required: true },
    { name: 'frequency', type: 'select', required: true },
    { name: 'hours', type: 'select', required: true },
    { name: 'currentTool', type: 'text', required: true },
    { name: 'pain', type: 'textarea' },
    { name: 'wish', type: 'textarea' },
    { name: 'budget', type: 'select' },
    { name: 'trial', type: 'checkbox' },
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
