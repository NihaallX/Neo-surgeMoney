# Neo SurgeMoney - FIRE Prototype

A front-end prototype for a FIRE (Financial Independence, Retire Early) savings app.

The app demonstrates a guided user journey:
- understand FIRE progress,
- define a retirement goal,
- run a low-friction first save,
- track progress on a dashboard,
- receive spending nudges and insight-based actions.

## Project Goal

This prototype is focused on product flow, visual direction, and interaction design rather than backend integration.

## User Flow (Implemented Screens)

1. Home
- Landing overview with quick metrics and monthly activity bars.
- Primary CTA: Set my FIRE goal.

2. Goal Setup
- Input monthly expense.
- Select target retirement age.
- Live calculation of:
	- required corpus (based on 25x annual expenses),
	- estimated monthly savings target.

3. Auto Save (Test First)
- "Start with Rs 1" concept to reduce commitment anxiety.
- User can pick a test amount and simulate transfer.
- Success state auto-transitions to dashboard.

4. Dashboard
- Goal progress ring.
- Key KPIs (saved, target, monthly contribution).
- Saving streak and recent transactions.

5. Nudge / Insights
- Contextual nudges (streak, overspend, milestone).
- Weekly summary cards and spend category bars.
- Action buttons route back to saving flow.

## Tech Stack

- React 19
- Vite 8
- ESLint 9
- Plain CSS + CSS variables
- Inline component styling for rapid prototyping

## Calculation Notes

- FIRE corpus uses the 4% rule approximation:
	- corpus = monthly_expense x 12 x 25
- Goal setup displays corpus in lakhs for readability.
- Monthly target is derived from remaining years to retirement.

These calculations are prototype-level and not financial advice.

## Current Scope and Limitations

- No backend, auth, or database.
- No persistent state (screen data resets on refresh).
- No real payment integration (auto-save is simulated).
- Data shown on dashboard and insights is sample/mock data.

## Suggested Next Steps

1. Add persistent app state (local storage or backend API).
2. Add real onboarding and profile inputs (income, risk, location).
3. Integrate account linking and secure payment rails.
4. Add analytics and event tracking for funnel optimization.
5. Add tests for calculation logic and navigation flow.

## Folder Structure

```text
src/
	App.jsx
	index.css
	screens/
		HomeScreen.jsx
		GoalSetupScreen.jsx
		AutoSaveScreen.jsx
		DashboardScreen.jsx
		NudgeScreen.jsx
```

## License

This project is currently intended for prototype/demo use.
