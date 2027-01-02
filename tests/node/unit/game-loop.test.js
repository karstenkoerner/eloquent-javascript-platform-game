// Need to inject fake requestAnimationFrame() and cancelAnimationFrame().

/*

Test Criteria:

- The first callback establishes an origin without advancing.
- Invalid/zero deltas do not advance state.
- Every update receives 1/120 seconds and no rendered frame performs more than 12 updates.
- At most 0.1 seconds from a frame is accepted and excess stall time is discarded, never queued for later catch-up.
- Render occurs once per active callback and no actor receives the whole stall as one step.
- There is never more than one active animation chain or one set of input handlers.
- Superseded display nodes are removed while the focusable outer game region remains stable across attempts.
- Completion/error/disposal leave no scheduled gameplay update or gameplay listener.
- Repeated disposal is harmless.

*/
