export const base = import.meta.env.BASE_URL;
export const moduleId = (name: string) => name.toLowerCase().replaceAll(' ', '-');
export const moduleHref = (name: string) => `/platform/${moduleId(name)}/`;
export const pilotButton = (classes: string, title = 'Request a paid evaluation') =>
  `<button class="button ${classes}" type="button" data-pilot>${title}</button>`;
