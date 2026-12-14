# Design

## Source of truth
Active · 2026-12-14 · Alarm Center and A/C Monitor, historical analysis. Evidence includes README.md, src/views/AlarmCenterView.vue, AlarmSummary.vue, AlarmTrends.vue, src/styles/global.css, src/lib/alarmTrends.js and the existing desktop and mobile browser captures. Temperature history follows AcMonitorView.vue, BmsRangeBar.vue, BmsChart.vue and the per-unit capabilities in src/lib/bms.js.

## Brand
Pegasus is a factory monitoring tool. Keep the existing blue navigation and neutral surfaces. Reserve alert colours for severity.

## Product goals
Show when incidents peak and which conditions recur. Keep monitoring and acknowledgement workflows unchanged.

## Personas and jobs
Shift operators investigate an unusual day. Maintenance leads use the ranked causes to prioritize work.

## Information architecture
Monitoring → Alarm Center → historical tab. Shared filters precede date controls, daily counts, Pareto and ranked detail.

Air Conditioner → A/C Monitor → Temperature history. Operators select one unit and period, compare room temperature with its setpoint, and inspect timestamped readings. Keep controls on the monitor and history read-only. Preserve the selected unit and time range between views.

## Design principles
Compare charts side by side where space allows. Keep exact counts visible. Separate the whole period from the selected day.

## Visual language
Use inherited fonts, tabular numbers, existing theme surfaces and chart blue for counts. Use teal for cumulative share. Use 12–16px spacing, fine borders and no decorative animation.

## Components
Reuse segmented period controls. Daily buttons select a date. Pareto bars use rank numbers shared by the detail list. Keep all chart styling local.

For A/C history reuse the shared range picker, zoomable chart, pagination and export menu. Use a solid blue room series and dashed orange setpoint. Distinguish unavailable sensors from gaps and never substitute zero. On narrow screens wrap summary metrics and allow scrolling inside the readings table.

## Accessibility
Target WCAG AA. Use keyboard buttons, visible focus, text equivalents, labels and explicit selected states. Avoid hover-only details.

## Responsive behavior
Stack plots on narrow containers. Allow horizontal scrolling within dense plots. Keep the latest day visible.

## Interaction states
Retain existing parent error handling. Show zero counts and an empty ranking for empty filters. Reset the date selection on range change.

## Content voice
Use concise labels in all four locales. Identify simulated data and Bangkok time. Count starts only.

## Implementation constraints
Vue 3, existing theme tokens, no added libraries. Test aggregation, selections, narrow layouts and built app under its Pages base path.

## Open questions
- [ ] Operations team to confirm future production retention before offering periods beyond 30 days.
