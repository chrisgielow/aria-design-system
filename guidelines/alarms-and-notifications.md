# Alarms and notifications

Aria's three status colors line up with the alarm priorities in IEC 60601-1-8, the standard for alarm systems in medical electrical equipment. Check the current edition before submitting anything for regulatory review.

| Priority | Token | Icon | Example | Behavior |
|---|---|---|---|---|
| Information (low) | `status-info` | Blue circle, "i" | New Policy | Dialog; OK to dismiss |
| Caution (medium) | `status-caution` | Yellow triangle, "!" | Door Open | Alert dialog; OK after the condition clears |
| Alarm (high) | `status-alarm` | Red triangle, "!" | Warning: Air in Line | Alert dialog with red header; never times out |

## Rules

- **Use the `Notification` component; don't build one-off alerts.** It sorts stacked messages, sets the right ARIA role, and ends with OK.
- **Stacked messages sort by priority, highest first,** and the header shows the count ("2 Notifications"). Arrival order doesn't matter.
- **Titles name the problem; the message says how to fix it.** "Door Open / Drawer 3 is still open. Close it fully to continue."
- **Alarm titles start with "Warning:"** so priority survives a black-and-white printout or a color-blind reader.
- **Never auto-dismiss a caution or alarm.** Acknowledgement is part of the safety record.
- **Don't use status colors for decoration** or for anything that isn't a status. Red means stop.
