# Database-first checkout

## Build
- Keep checkout as a guest flow using the existing Lovable Cloud browser client and the `public.orders` insert policy.
- Validate the required customer details and the mandatory captured GPS pin, then insert the exact order columns with a generated UUID and JSON line items.
- Open WhatsApp only as an optional action after the database confirms a successful insert; save the receipt/profile locally and clear the cart only on success.
- On insert failure, log the exact error, show it to the customer, and leave the cart intact.

## Technical details
- Avoid `.select()` after insert because guest orders have no read permission; provide the generated UUID on insert so the receipt can show the same database ID.
- Preserve the existing delivery calculations and current Gwalior-only checkout restriction.
- Verify the preview build and exercise success/failure states with a mocked database response, without creating a test order in the live customer table.
