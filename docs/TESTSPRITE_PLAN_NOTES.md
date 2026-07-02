# TestSprite Plan Notes

During the validation-error flow, the original detailed plan was marked Blocked even though the report showed 3/3 assertions passed. A minimal validation plan passed 4/4.

The lesson for future plans is to keep frontend checks explicit and visible:

- Prefer positive assertions.
- Use stable `data-testid` selectors.
- Make the final success state obvious.
- Avoid negative-only assertions.
- Avoid relying only on browser-native blocked submission behavior.
- Do not change real app behavior just to satisfy TestSprite.

This is why later plans focus on visible evidence:

- detail panel visible
- approved reply visible
- learning event visible
- risk flag visible
- audit recommendation visible
- moat cards visible
