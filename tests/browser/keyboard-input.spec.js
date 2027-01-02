/*

Test Criteria:

- Key repeat does not accumulate speed or multiply jumps.
- Keyup clears the held state.
- Only the focused active game consumes arrow defaults.
- Tab remains normal navigation.
- No movement or page-scroll suppression is applied outside the game region.
- There is never more than one active animation chain or one set of input handlers.
- Repeated disposal is harmless.

*/
