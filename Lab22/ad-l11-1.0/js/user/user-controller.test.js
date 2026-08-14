const UserController = require("./user-controller");
const User = require("./user");

const userController = new UserController();

test('add user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    expect(userController.getUsers()).toContain(user);
  });

test('remove user to userController', () => {    
    let user = new User(1234,"Santiago", "santiago@generation.org");
    userController.add(user);    
    userController.remove(user);
    expect(userController.users).not.toContain(user);
  });

test("add user that is not already in userController", () => {
  let user = new User(1234,"Santiago", "santiago@generation.org");
  expect(userController.getUsers()).not.toContain(user);
  userController.add(user);
  expect(userController.getUsers()).toContain(user);
})

test("remove a user that is not in userContoller", () => {
  let user1 = new User(1234,"Santiago","santiago@generation.org");

  let user2 = new User(5678,"Leonel","leonel@generation.org");

  userController.add(user1);

  expect(userController.getUsers()).toContain(user1);
  expect(userController.getUsers()).not.toContain(user2);

  userController.remove(user2);

  expect(userController.getUsers()).toContain(user1);
  expect(userController.getUsers()).not.toContain(user2);
});

test("Found a user that is in userControlle by Email", () =>{
  let user1 = new User(1234,"Santiago","santiago@generation.org");
  userController.add(user1);
  expect(userController.findByEmail("santiago@generation.org")).toEqual(user1);
});

test("Found a user that is in userControlle by ID", () =>{
  let user1 = new User(1234,"Santiago","santiago@generation.org");
  userController.add(user1);
  expect(userController.findById(1234)).toEqual(user1);
});

test("Found a user that is not in userControlle by Email", () =>{
  let user1 = new User(1234,"Santiago","santiago@generation.org");
  let user2 = new User(5678,"Leonel","leonel@generation.org");

  userController.add(user1);
  expect(userController.getUsers()).toContain(user1);
  expect(userController.getUsers()).not.toContain(user2);

  expect(userController.findByEmail("leonel@generation.org")).toBeUndefined();
});

test("Found a user that is not in userControlle by ID", () =>{
  let user1 = new User(1234,"Santiago","santiago@generation.org");
  let user2 = new User(5678,"Leonel","leonel@generation.org");

  userController.add(user1);
  expect(userController.getUsers()).toContain(user1);
  expect(userController.getUsers()).not.toContain(user2);

  expect(userController.findById(5678)).toBeUndefined();
});