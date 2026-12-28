import '@testing-library/jest-dom/vitest';

function dialogShow(this: HTMLDialogElement) {
  this.setAttribute('open', '');
}

function dialogClose(this: HTMLDialogElement) {
  this.removeAttribute('open');
}

if (typeof HTMLDialogElement !== 'undefined') {
  if (typeof HTMLDialogElement.prototype.show !== 'function') {
    HTMLDialogElement.prototype.show = dialogShow;
  }
  if (typeof HTMLDialogElement.prototype.close !== 'function') {
    HTMLDialogElement.prototype.close = dialogClose;
  }
}
