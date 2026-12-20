# Waiting

A clinician who doesn't know whether the station is working will press again, walk away, or reboot it. Aria makes the wait legible. `useBusyPhase` implements these rules; use it rather than re-deriving them.

| Situation | Show | Token |
|---|---|---|
| Duration unknown, or under 4 s | `ActivityIndicator` alone | `motion.indicator-max` |
| Duration can be estimated and is over 4 s | `BusyDialog` with `percent` and time remaining | `motion.indicator-max` |
| Duration unknown and passes 30 s, or known to exceed 30 s | `BusyDialog` with elapsed time and Cancel | `motion.dialog-escalate` |

## Rules

- **The indicator turns clockwise, one revolution per 4 s, in 45° steps.** Stepped motion reads as "working" without the urgency of a fast spinner. It stops under `prefers-reduced-motion`.
- **When a short wait finishes, the indicator disappears.** When a dialog wait finishes, the dialog stays, the header reads "Done!", Cancel disables and OK becomes the action. The user confirms they saw the result.
- **Write time in words:** "About 15 seconds remain", "1 hour 45 minutes elapsed". Not "00:15".
