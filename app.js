// Demo form validation — sample only. Nothing is sent or stored anywhere;
// a live build connects the form to your CRM / inbox / booking tool.
document.querySelectorAll('form[data-demo]').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault(); let ok = true;
    form.querySelectorAll('[required]').forEach(field => {
      const msg = form.querySelector('[data-msg-for="' + field.id + '"]');
      let error = '';
      if (!field.value.trim()) error = 'Please fill this in.';
      else if (field.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(field.value))
        error = 'That address looks incomplete — check for typos.';
      else if (field.dataset.min && field.value.replace(/\D/g, '').length < +field.dataset.min)
        error = 'Please enter a valid number.';
      field.classList.toggle('err', !!error);
      if (msg) msg.textContent = error;
      if (error) ok = false;
    });
    const success = form.querySelector('.success');
    if (ok && success) { success.style.display = 'block'; form.querySelectorAll('input,select,button').forEach(el => el.disabled = true); }
  });
  form.querySelectorAll('[required]').forEach(field =>
    field.addEventListener('input', () => { field.classList.remove('err');
      const m = form.querySelector('[data-msg-for="' + field.id + '"]'); if (m) m.textContent = ''; }));
});
