import { session, db } from "@elements/app";

export interface Family {
  householdId: string;
  listId: string;
  parentId: string;
  kidId: string;
}

/** A household with a parent, a kid and one list, signed in as the parent. */
export function family(name: string = "The Testers"): Family {
  let householdId = db.query<{ id: string }>`insert into households (name) values (${name}) returning id`.firstOrThrow().id;
  let slug = householdId.slice(-8);

  let parentId = db.query<{ id: string }>`insert into users (householdId, email, name, color, passwordHash)
     values (${householdId}, ${`parent-${slug}@example.com`}, 'Pat Tester', 'green', crypt('password1', genSalt('bf', 4)))
     returning id`.firstOrThrow().id;

  let kidId = db.query<{ id: string }>`insert into users (householdId, email, name, color, passwordHash)
     values (${householdId}, ${`kid-${slug}@example.com`}, 'Kit Tester', 'blue', crypt('password1', genSalt('bf', 4)))
     returning id`.firstOrThrow().id;

  let listId = db.query<{ id: string }>`insert into groceryLists (householdId, name) values (${householdId}, 'Weekly shop') returning id`.firstOrThrow().id;

  session.login({ userId: parentId, userName: "Pat Tester", householdId });

  return { householdId, listId, parentId, kidId };
}
