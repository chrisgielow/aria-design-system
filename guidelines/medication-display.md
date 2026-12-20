# Medication display

These rules exist because the screens that use them dispense medication. Most follow ISMP and Joint Commission guidance on preventing medication errors.

## Patient identity

- **Show at least two identifiers (name plus DOB or ID) whenever medications are on screen.** Use `PatientSummary`.
- **Show allergies always.** Write "None reported" rather than leaving the field blank; blank could mean "not checked".

## Medication areas stay clear

The hardware rule: medication-containing areas are always clear and transparent. The UI equivalent: medication lists sit on a plain white `surface-panel` with no tint, pattern, watermark or decoration. Selection is the only fill allowed, and it also adds a left bar so it doesn't rely on color.

## Names, doses and abbreviations

- **Brand bold, strength regular:** **Coumadin** 2.5 mg Tablet. Always show the generic name too.
- **Units in lowercase SI form:** mg, mL, mcg. Not MG, ML or Ml.
- **Leading zero, no trailing zero:** 0.5 mg, never .5 mg; 5 mg, never 5.0 mg.
- **No error-prone abbreviations:** write "Daily", not "QD"; "Every other day", not "QOD". Both are on the Joint Commission Do Not Use list.
- **Doses and IDs use tabular figures** so columns line up (set globally in `base.css`).

## One action per screen

- **Exactly one `intent="action"` button per screen.** It's the step that moves the workflow forward (Remove Selections), sits bottom right, and carries a chevron.
- **Disable the action until its preconditions are met,** such as at least one medication selected, and show the count on the companion button ("List Selections (2)").
- **Overrides are a separate tab, never the default.** "All (Override)" exists, but "Ordered" opens first.
