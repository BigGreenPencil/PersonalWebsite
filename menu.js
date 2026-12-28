// The three-bar menu: opens when a mouse hovers over it,
// or with a tap on a phone, or with Enter on a keyboard.
document.querySelectorAll('.site-menu').forEach(function (menu) {
  var button = menu.querySelector('.menu-button');

  function setOpen(open) {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
  }

  menu.addEventListener('pointerenter', function (e) {
    if (e.pointerType === 'mouse') setOpen(true);
  });
  menu.addEventListener('pointerleave', function (e) {
    if (e.pointerType === 'mouse') setOpen(false);
  });
  button.addEventListener('click', function (e) {
    // a mouse has already opened it by hovering, so a click keeps it open
    setOpen(e.pointerType === 'mouse' || !menu.classList.contains('open'));
  });
  menu.addEventListener('focusout', function (e) {
    if (e.relatedTarget && !menu.contains(e.relatedTarget)) setOpen(false);
  });
  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
});
