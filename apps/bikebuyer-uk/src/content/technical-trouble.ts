export type TechnicalTroubleContext = 'submission' | 'delivery' | 'photos' | 'catalogue' | 'draft';

const messages = {
  submission: {
    heading: 'Trouble confirming your enquiry',
    message: 'We’re having trouble confirming your enquiry right now. Your answers are still here. You can try again or contact us below.',
  },
  delivery: {
    heading: 'Your enquiry is safely saved',
    message: 'Delivery to our team has not been confirmed yet. Keep your reference and check the delivery status, or contact us below. Please do not send a second enquiry.',
  },
  photos: {
    heading: 'Help with photographs',
    message: 'We’re having trouble saving or updating your photographs. Saved photographs and your other answers are kept. Retry the photo action, or contact us below.',
  },
  catalogue: {
    heading: 'Help with the motorcycle list',
    message: 'The matching make and model list is temporarily unavailable. Your existing answers are kept. Retry the list, or contact the team with your motorcycle details.',
  },
  draft: {
    heading: 'Trouble saving online',
    message: 'We could not confirm that your latest answers were saved online. Your answers are still on this page. Keep it open and retry saving, or contact us below.',
  },
} as const;

/** Copy distinguishes an unknown receipt from an enquiry already durably saved. */
export function technicalTroubleContent(context: TechnicalTroubleContext) {
  return messages[context] ?? messages.submission;
}

/** Only a public customer reference is displayed; receipt or draft tokens are never accepted. */
export function publicTroubleReference(value: unknown): string | undefined {
  return typeof value === 'string' && /^BBUK-[A-Z0-9][A-Z0-9-]{0,59}$/i.test(value)
    ? value
    : undefined;
}
