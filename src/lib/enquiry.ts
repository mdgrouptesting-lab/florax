export const ENQUIRY_EVENT = 'flowrax:enquiry';

/** Opens the booking form. With a message it is filled in as a price request. */
export function openEnquiry(message = '') {
  window.dispatchEvent(new CustomEvent<string>(ENQUIRY_EVENT, { detail: message }));
}
