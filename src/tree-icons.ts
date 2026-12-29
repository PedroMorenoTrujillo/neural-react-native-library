const svg = (path: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${path}</svg>`;
export const NEU_CHEVRON_DOWN = svg('<path d="m6 9 6 6 6-6"/>');
export const NEU_CHEVRON_RIGHT = svg('<path d="m9 6 6 6-6 6"/>');
export const NEU_FOLDER = svg('<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10H3Z"/>');
export const NEU_FILE = svg('<path d="M14 3H5v18h14V8ZM14 3v5h5M8 13h8M8 17h5"/>');
export const NEU_ARROW_UP = svg('<path d="m6 12 6-6 6 6M12 6v12"/>');
export const NEU_ARROW_DOWN = svg('<path d="m6 12 6 6 6-6M12 6v12"/>');
export const NEU_CLOSE = svg('<path d="m6 6 12 12M18 6 6 18"/>');
export const NEU_MORE = svg(
  '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
);
export const NEU_CHEVRON_LEFT = svg('<path d="m15 6-6 6 6 6"/>');
export const NEU_EDIT = svg('<path d="m16 3 5 5-13 13H3v-5zM14 5l5 5"/>');
