/* How to Use: this app's own guide topics and tour steps. The offline topic comes from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Patient safety: tours here only point. No step may type, sign, save, create a PDF, export, restore or delete. */
window.HOWTO_STRINGS = {
  offerLater: 'You can find it later under How to Use, at the bottom of every screen.',
  finText: 'To see it again, or to look up one feature, tap How to Use at the bottom of any screen.'
};
window.HOWTO = {
  app: 'Rx Generator',
  prefix: 'rx',
  shared: ['offline'],
  /* read by js/howto-sheet.js. tab(name, true) switches the tab without adding to the app's own Back list */
  screens: {
    '#/': function () { tab(loadProfile().name ? 'Rx' : 'Pr', true); },
    '#/rx': function () { tab('Rx', true); }, '#/saved': function () { tab('Sv', true); }, '#/profile': function () { tab('Pr', true); }
  },
  after: function () { TS.length = 0; },   // the app's Back button goes to Prescription after a tour, not back through the tour
  quick: ['profile', 'write', 'saved', 'backup'],
  topics: [   // shared: true lists a topic under The basics
    {
      id: 'profile', title: 'Set up your profile', summary: 'Do this once before your first prescription',
      body: [
        { steps: ['Tap **My profile**.', 'Fill in your name, PRC and PTR numbers, and S2 number if you have one.', 'Add your clinic’s name, address, contact number and hours for the letterhead.', 'Sign in the box with your finger or a stylus.', 'Tap **Save profile on this device**.'] },
        'If you work in more than one clinic, tap **+ New profile** for each. Choose which one to use under **Prescribing as**.'
      ],
      tour: [
        { quick: true, at: '#/profile', target: '#p_name', title: 'Start with your profile', text: 'Your name, license numbers and clinic are printed on every prescription. You fill these in once.' },
        { quick: true, at: '#/profile', target: '#sig', title: 'Add your signature', text: 'Sign here, then tap Save profile on this device below it.' }
      ]
    },
    {
      id: 'write', title: 'Write a prescription', summary: 'From patient details to PDF',
      body: [
        { steps: ['Tap **Prescription** and check **Prescribing as**.', 'Fill in the patient’s details, including allergies.', 'Fill in the medication. The generic name and quantity are required. Tap **+ Add another medication** for more.', 'Check your signature, or tap **Clear and re-sign**.', 'Read everything again, then tap **Create PDF**. You can save, print or send it from your device.'] },
        'The form clears after the PDF is made.',
        { note: 'The app does not check doses, allergies or interactions. Verify every prescription before you issue it. Dangerous drugs (S2) still need the official DDB prescription form.' },
        'The PDF’s file name includes the patient’s name, so be careful where you save or send it.'
      ],
      tour: [
        { quick: true, at: '#/rx', target: '#pt_name', title: 'Patient details', text: 'Fill in the patient’s name, age, address and allergies here.' },
        { quick: true, at: '#/rx', target: '.med .m_gen', title: 'Add the medication', text: 'Generic name and quantity are required. The app does not check doses, allergies or interactions.' },
        { quick: true, at: '#/rx', target: '#gen', title: 'Make the PDF', text: 'Read everything again first. Then this makes a signed PDF to print, save or send, and clears the form.' }
      ]
    },
    {
      id: 'saved', title: 'Templates and patient list', summary: 'Save time on repeat prescriptions',
      body: [
        { h: 'Templates' }, 'Fill in a medication you often prescribe and tap **Save as template**. Next time, choose it under **+ Add medication from template** and check every field. Templates hold the medication only.',
        { h: 'Patient list and history' }, 'This is **off** unless you turn it on in **Saved**. When it is on, each PDF you make also saves the patient’s details and the medications on this device, so you can use them again. The history keeps the latest 200.',
        { note: 'Turning it on means you are keeping patient data. Lock your device with a passcode, and delete entries you no longer need.' }
      ],
      tour: [
        { at: '#/rx', target: '#tplSel', title: 'Use a template', text: 'Medications you saved as templates are listed here. Check every field after you choose one.' },
        { quick: true, at: '#/saved', target: '#vSv label', title: 'Patient list is optional', text: 'Patient details are kept only if this is ticked. They then stay on this device, so lock it with a passcode.' }
      ]
    },
    {
      id: 'backup', shared: true, title: 'Back up and move to a new phone', summary: 'Your profile stays on this device',
      body: [
        'Your profiles, signatures and templates are saved **only in this browser, on this device**. Nothing is sent to a server. Clearing your browser data or deleting the app icon can erase them.',
        { steps: ['Tap **My profile** and scroll to **Backup and restore**.', 'Tap **Export backup** and keep the file somewhere private.', 'On the new phone, open the same place, tap **Restore from file** and choose that file.'] },
        { note: 'The file contains your signature and is not encrypted. Leave **Include patient list and history** unticked unless you need it. Restoring replaces the profiles and templates on that device.' }
      ],
      tour: [
        { quick: true, at: '#/profile', target: '#bkExp', title: 'Keep a backup', text: 'Export your profile and templates before you change phones. The file has your signature and is not encrypted, so keep it private.' }
      ]
    },
    {
      id: 'theme', shared: true, title: 'Change the look', summary: 'Dark mode and the 16-bit theme',
      body: ['The app follows the light or dark setting of your device.', 'Tap **16-BIT** at the top right for the pixel game look, and **MODERN** to go back. It does not change the PDF.'],
      tour: [
        { at: '#/rx', target: '#theme', title: 'Change the look', text: 'Switch between the modern and 16-bit look. The PDF stays the same.' }
      ]
    },
    {
      id: 'install', shared: true, title: 'Install it on your phone or laptop', summary: 'Open it like any other app',
      body: [
        { h: 'iPhone and iPad' }, { steps: ['Open the app’s link in **Safari**.', 'Tap the **Share** button (the square with an arrow).', 'Scroll down and tap **Add to Home Screen**, then **Add**.'] },
        { h: 'Android' }, { steps: ['Open the link in **Chrome**.', 'Tap **⋮** at the top right.', 'Tap **Install app** or **Add to Home screen**.'] },
        { h: 'Laptop (Chrome or Edge)' }, { steps: ['Open the link.', 'Click the install icon at the right end of the address bar, then **Install**.'] },
        { note: 'On iPhone and iPad, the Home Screen app and Safari keep separate data. Install first, then set up your profile in the installed app. If you already have a profile in Safari, export a backup there and restore it in the installed app.' }
      ]
    },
    {
      id: 'updates', shared: true, title: 'Updates and problems', summary: 'Get the latest version or report an error',
      body: ['The app updates itself when you have internet. If something looks old or odd, close it fully and open it again, twice if needed.', 'Found a mistake? Email **isaymotion@gmail.com** with a short description. Never send a real prescription or anything that identifies a patient.']
    }
  ]
};
