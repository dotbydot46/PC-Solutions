# Activate bank transfer

The owner has requested bank transfer. Current public display is a non-payable demo; no bank account has been supplied or verified.

1. Obtain written confirmation from the owner of bank name, exact account holder, UK sort code and account number, and permission to publish these public receiving details.
2. Update src/bank-payment.mjs with the verified values and set enabled to true. The configuration fails closed on missing or obviously placeholder values. Format checking does not verify account ownership. Review the diff with the owner before deploying.
3. Run npm test, npm run build and browser QA. The demo tests intentionally require demo mode; when activating, update tests to verify the approved display and copy controls without exposing bank credentials.
4. If the bank offers an official payment request QR code or link, obtain it directly from the bank and test the recipient, currency, amount and reference behaviour before adding. Do not manufacture a QR code containing fictional account details or imply a generic text QR initiates payment.
5. Staff agree final amount and collection arrangements before requesting transfer, match the reference and cleared funds, and notify customers when ready. Agree privacy, cancellation, refunds and retention terms before accepting advance payments.

No secret bank credentials, API tokens or customer records should be committed. No automatic payment verification or online banking connection exists.
