enum Role {
  Admin,
  Editor,
  Viewer,
  Guest,
}
// if there aren't predefined roles, you can use numbers, beginning from 0

let userRole: Role = 0; // Admin
let userRole2: Role = 1; // Editor
let userRole3: Role = Role.Viewer; // Viewer

//example with string enums
enum UserRole {
  Admin = "ADMIN",
  Editor = "EDITOR",
  Viewer = "VIEWER",
  Guest = "GUEST",
}

//let userRoleString: UserRole = 0; // in this case it will cause an error because the type is not assignable
let userRoleString: UserRole = UserRole.Admin; // Admin

// there are also literal types, which are types that can only take a specific value
let UserStatus: "active" | "inactive" | "banned" = "active"; // valid assignment

/* CUSTOM TYPES */
type UserHobbies = "reading" | "dancing" | "gaming"; // custom type with specific string values

function showHobbie(hobbie: UserHobbies) {
  return `User's hobby is: ${hobbie}`;
}

type User = {
  name: string;
  age: number;
  role: UserRole;
  hobbies: UserHobbies[];
};
