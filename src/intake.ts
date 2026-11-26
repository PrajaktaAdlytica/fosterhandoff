import { icon } from './content';

export function intakeForm(kind: 'dialog' | 'page') {
  return `<form class="intake-form" data-intake aria-label="Pilot interest">
    <label>Work email<input type="email" name="email" required placeholder="name@example.org" autocomplete="email"></label>
    <label>Organization<input name="organization" required autocomplete="organization"></label>
    <label>Role<input name="role" required autocomplete="organization-title"></label>
    <label>Pilot interest<select name="interest" required><option value="">Choose one</option><option>Paid evaluation</option><option>Annual agency scope</option></select></label>
    <label>Data permission<select name="permission" required><option value="">Choose one</option><option>Still to confirm</option><option>Agency and school discussing</option><option>Both can discuss scope</option></select></label>
    <label>Follow-up preference<select name="followUp" required><option value="">Choose one</option><option>Contact me about an evaluation</option><option>Record interest without follow-up</option></select></label>
    ${kind === 'page' ? '<label class="intake-wide">Current workflow<select name="baseline"><option value="">Choose one</option><option>Agency case system</option><option>School records portal</option><option>Direct liaison follow-up</option><option>Combination of tools</option></select></label>' : ''}
    <button class="button dark" type="submit">Preview request</button>
  </form><div class="intake-result" data-intake-result role="status" tabindex="-1" hidden><strong>Preview complete.</strong><p>Your details were cleared. No request was sent.</p><button class="button outline compact" type="button" data-intake-reset>Start a new preview</button></div>`;
}

export const pilotDialog = `<dialog id="pilot-dialog" aria-labelledby="intake-title"><div class="dialog-top"><p class="eyebrow">School Continuity</p><button type="button" class="icon-button" data-close aria-label="Close pilot request">${icon('close')}</button></div><h2 id="intake-title">Request a paid evaluation.</h2><p>Use fictional business details to preview the intake. This form runs locally in your browser.</p>${intakeForm('dialog')}<p class="intake-link"><a href="/contact/">See evaluation prerequisites</a></p></dialog>`;

export function mountIntake(track: (name: string, detail: string) => void, page: string) {
  const dialog = document.querySelector<HTMLDialogElement>('#pilot-dialog')!;
  function reset(form: HTMLFormElement) {
    form.reset();
    form.hidden = false;
    form.nextElementSibling!.setAttribute('hidden', '');
  }
  document.querySelectorAll<HTMLFormElement>('[data-intake]').forEach(form => {
    const result = form.nextElementSibling as HTMLElement;
    form.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(form);
      const qualified = data.get('interest') === 'Paid evaluation' && data.get('permission') === 'Both can discuss scope' && data.get('followUp') === 'Contact me about an evaluation';
      track(qualified ? 'qualified_request_preview' : 'pilot_preview', page);
      form.reset();
      form.hidden = true;
      result.hidden = false;
      result.focus();
    });
    result.querySelector('button')!.addEventListener('click', () => {
      reset(form);
      form.querySelector('input')!.focus();
    });
  });
  const modalForm = dialog.querySelector<HTMLFormElement>('form')!;
  document.querySelectorAll('[data-pilot]').forEach(button => button.addEventListener('click', () => {
    track('pilot_cta_click', page);
    reset(modalForm);
    if (button.textContent?.includes('annual')) modalForm.querySelector<HTMLSelectElement>('[name=interest]')!.value = 'Annual agency scope';
    dialog.showModal();
  }));
  dialog.querySelector('[data-close]')!.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => reset(modalForm));
}
