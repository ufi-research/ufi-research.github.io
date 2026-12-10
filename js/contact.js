(() => {
  const redirect = document.querySelector('.contact-form input[name="redirect"]');
  if (redirect && window.location.protocol === 'https:') {
    redirect.value = new URL('thanks.html', window.location.href).href;
  }

  const layout = document.querySelector('.contact-layout');
  const researchCopy = document.getElementById('research-copy');
  const participantCopy = document.getElementById('participant-copy');
  const formHeading = document.getElementById('form-heading');
  const studyNote = document.getElementById('study-note');
  const subjectLabel = document.getElementById('subject-label');
  const enquiryType = document.getElementById('enquiry-type');
  const testerHeading = document.getElementById('contact-tester-heading');
  const testerDescription = document.getElementById('contact-tester-description');

  function showAudience(participant) {
    researchCopy.hidden = participant;
    participantCopy.hidden = !participant;
    layout.setAttribute('aria-labelledby', participant ? 'participant-heading' : 'contact-heading');
    formHeading.textContent = participant ? 'Contact the Playtest Team' : 'Send Us a Message';
    studyNote.hidden = !participant;
    subjectLabel.textContent = participant ? 'What is your question about?' : 'Subject';
    enquiryType.value = participant ? 'Participant enquiry' : 'Research enquiry';
    testerHeading.textContent = participant ? 'Trying to join the participant list?' : 'Interested in taking part?';
    testerDescription.textContent = participant
      ? 'Visit our Playtest page to learn how it works and sign up.'
      : 'Learn how playtesting works and join the participant list.';
  }

  showAudience(window.location.hash === '#participants');
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash;
    // In-page anchors such as the skip link keep the current audience.
    if (hash === '#participants' || hash === '#research' || hash === '') {
      showAudience(hash === '#participants');
    }
  });
})();
