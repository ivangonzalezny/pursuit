const params = new URLSearchParams(window.location.search);
const incomingEmail = params.get('email');
if (incomingEmail) {
  document.getElementById('registrationEmail').value = incomingEmail;
}

document.getElementById('awakeRegistration').addEventListener('submit', function(event) {
  event.preventDefault();

  if (!this.checkValidity()) {
    this.reportValidity();
    return;
  }

  this.style.display = 'none';
  const success = document.getElementById('successPanel');
  success.hidden = false;
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
