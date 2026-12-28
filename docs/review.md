# Sample engineering review

**Illustrative example · Event booking application**

This fictional review shows how we would report one finding to a product owner and their developers.

## Release decision

**Hold the booking release.** A customer can reserve two places after making a single booking request. Fix the retry behaviour before opening registration.

## Finding 01 · Duplicate bookings

A customer submits a booking. The server saves it, but the connection drops before the confirmation arrives. The app automatically retries and the server creates a second booking.

### Evidence

In the example test, one customer action produced two booking references. Available capacity fell from 10 places to 8. The expected remaining capacity was 9.

### Recommended change

Generate a unique request identifier for each booking attempt and reuse it on retries. Enforce uniqueness for that customer and request in the database. Return the original confirmation when the same request is repeated.

### Acceptance checks

- Repeat a request after losing the response. Both responses should reference the same booking.
- Send two identical requests concurrently. Capacity should fall by one.
- Make a deliberate second booking with a new identifier. Both bookings should remain valid.

## Next decision

Repeat the checks in staging. Review any existing duplicates separately before changing customer records.

[Discuss a review of your application](/code-review.md)
