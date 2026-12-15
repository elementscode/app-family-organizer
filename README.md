![Family Organizer: A grocery list grouped by aisle, with the quantity and the person who added each item.](.github/family-organizer.png)

# Family Organizer

An open source family organizer for a household, with shared grocery lists, a chore chart, a weekly dinner plan and email invitations. Use the family organizer as it is, or ask an AI agent such as Claude Code for each change your family needs.

**[Run the family organizer on your machine](https://elements.dev/apps/family-organizer)**

The app's code is open source and MIT licensed. You pay for the Elements tooling, and a free trial gets you started. Need help? Write to hello@elements.dev.

## Features

- **Grocery lists.** Each household keeps several lists, and each item is grouped by aisle. Everyone in the household sees an item appear or get checked off on their own phone.
- **Chore chart.** Daily and weekly chores carry points. Checking one off adds its points to the person who did it, and the chart shows each person's total for the week.
- **Week view.** A strip of seven days shows how many chores are done on each day. A person can go back or forward a week.
- **Dinner plan.** Each night of the week gets a dinner, a cook and an ingredient list. Add to list puts the ingredients on a grocery list, sorted into aisles.
- **Family invites.** A member enters an email address to invite someone. The invitation email holds a link that lands the new person in the household.
- **Private households.** Each household sees only its own lists, chores, dinners and members. A new family signs up and starts its own household.

## Elements

You continue building the family organizer with your own AI agent and the Elements tooling.

Elements is a build server, full stack framework, Postgres database and deployment, engineered as one system. This family organizer is built with these parts of Elements:

- **Live tables.** Grocery items, chores, dinners and invitations change on every household member's open screen when one person edits them.
- **Sign-in and sessions.** Each person signs in with an email and a password, and the session limits every screen to that person's own household.
- **Email.** The invitation email carries the link that brings a new person into the household.
- **RPC functions.** The browser calls server functions directly, such as the function that adds a dinner's ingredients to a grocery list.
- **Migrations.** SQL files define the tables and the sample household, and the build applies each file.

The build server checks the agent's work as the agent builds: it type checks the server and browser code, applies migrations and reports each error to the agent. A security mistake, such as calling a server-only function from the browser, is a compile error. The agent reads the report and fixes its own mistakes before it tells you a feature is done. The same checks run on every feature you ask for next.
