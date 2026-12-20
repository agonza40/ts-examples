# ts-examples
TypeScript examples

These examples use features available by November 2017 (TypeScript 2.6).
Compile them with `tsc --noEmit`. Intentional compiler errors are commented
out; uncomment them individually to see the diagnostics.

## Immutable updates

In `union.ts`, `State` has `readonly` properties and `update` returns a new
object using object spread instead of changing the input. This shallow copy
is sufficient because the state contains only numbers and strings.

`readonly` prevents assignments through that TypeScript type at compile time;
it does not freeze objects at runtime or make nested objects immutable.
Similarly, the getter-only `length` property in `objects.ts` is implicitly
readonly, and its equivalent interface must preserve that restriction.
