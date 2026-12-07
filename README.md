# SafeRead

A small browser tool that checks a suspicious SMS, WhatsApp message or email and explains the warning signs in plain words, then says what to do next.

Live: https://somdipto.github.io/saferead-message-checker/

## Who it helps
People who get "your account will be blocked", KYC, OTP, prize, job-task and fake-police messages and are not sure what to do. Aimed at first-time smartphone users and older relatives.

## How it works
Plain HTML, CSS and JavaScript. `app.js` has a rule list (OTP or PIN requests, urgency, account-block threats, KYC lures, prize and fee demands, task scams, fake authority, shortened or look-alike links, secrecy requests). Each match adds a weighted score and a one-line reason. Everything runs in the browser. Nothing is uploaded, stored or sent. There is no AI model and no network call.

Run the tests: `node test.js`

## Example
Sample scam message in the tool: an urgent bank KYC text with a look-alike link, an OTP request and a "do not tell anyone" line. It scores as high risk with seven reasons shown. A genuine "your OTP is 123456, do not share it" notice does not score as high risk.

## Limits
- Rule-based, so new scam wording can be missed and honest messages can be flagged.
- A low score is not proof a message is safe.
- English only. Phone numbers and attachments are not checked.
- Helpline text is for India (1930, cybercrime.gov.in).
- Tested with the small test file in this repo. Not tested with real users.

## Build dates and credits
Built on 7 December 2026 for SafeSpace Hacks. No pre-existing code was reused. The code was written with AI assistance (an AI coding assistant), then reviewed and tested by hand. No libraries, datasets or third-party assets.

MIT license.
