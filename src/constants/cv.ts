// Google Drive file id, extracted from the share link:
// https://drive.google.com/file/d/1vQhEeTHx8NHW1MjF7rlNzkkV0nwt8Iyz/view?usp=sharing
const CV_FILE_ID = "1vQhEeTHx8NHW1MjF7rlNzkkV0nwt8Iyz";

// Original share link — used for the "open full CV in a new tab" action.
export const CV_VIEW_URL = `https://drive.google.com/file/d/${CV_FILE_ID}/view?usp=sharing`;

// Google Drive's embeddable preview link — used inside the in-page modal.
export const CV_EMBED_URL = `https://drive.google.com/file/d/${CV_FILE_ID}/preview`;
