# Contributing

Thanks for helping improve AI Adventurer Guild.

## Before you start
- Check existing issues and discussions to avoid duplicate work.
- For large changes, open an issue first to discuss the approach.
- Keep the prototype dependency-free unless a new dependency is justified.

## Development
1. Fork the repository and create a feature branch.
2. Run the app with `python -m http.server 8080`.
3. Test the main interactions: select agents, create quests, assign tasks, call a meeting, talk, and take a break.
4. Keep agent data in `js/data.js` rather than hard-coding agent-specific UI.
5. Open a pull request with a clear description and screenshots for visual changes.

## Pull request checklist
- [ ] The app loads without console errors.
- [ ] Existing interactions still work.
- [ ] Responsive layout has been checked.
- [ ] Documentation is updated where needed.
- [ ] No secrets or personal data are committed.
