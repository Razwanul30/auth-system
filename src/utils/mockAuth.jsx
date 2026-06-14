// Mock user database (in real app this would be a backend)
const MOCK_USERS_KEY = "auth_users";
const TOKEN_KEY = "auth_token";
const USER_KEY = "auth_user";

// Generate a mock JWT-like token
const generateToken = (user) => {
  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      id: user.id,
      email: user.email,
      name: user.name,
      iat: Date.now(),
      exp: Date.now() + 7 * 24 * 60 * 60 * 1000, // 7 days
    })
  );
  const signature = btoa(`mock_signature_${user.id}`);
  return `${header}.${payload}.${signature}`;
};

// Decode mock token
export const decodeToken = (token) => {
  try {
    const payload = token.split(".")[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
};

// Get all users from localStorage
const getUsers = () => {
  const users = localStorage.getItem(MOCK_USERS_KEY);
  return users ? JSON.parse(users) : [];
};

// Save users to localStorage
const saveUsers = (users) => {
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
};

// Register a new user
export const registerUser = async (name, email, password) => {
  // Simulate network delay
  await new Promise((r) => setTimeout(r, 1000));

  const users = getUsers();

  if (users.find((u) => u.email === email)) {
    throw new Error("This email is already registered.");
  }

  const newUser = {
    id: `user_${Date.now()}`,
    name,
    email,
    password, // In real app: hashed password
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  saveUsers(users);

  const token = generateToken(newUser);
  const safeUser = { id: newUser.id, name: newUser.name, email: newUser.email };

  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(safeUser));

  return { token, user: safeUser };
};

// Login existing user
export const loginUser = async (email, password) => {
  await new Promise((r) => setTimeout(r, 1000));

  const users = getUsers();
  const user = users.find((u) => u.email === email && u.password === password);

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  const token = generateToken(user);
  const safeUser = { id: user.id, name: user.name, email: user.email };

  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(safeUser));

  return { token, user: safeUser };
};

// Logout
export const logoutUser = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

// Check if user is authenticated
export const getStoredAuth = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  const user = localStorage.getItem(USER_KEY);

  if (!token || !user) return null;

  const decoded = decodeToken(token);
  if (!decoded || decoded.exp < Date.now()) {
    logoutUser();
    return null;
  }

  return { token, user: JSON.parse(user) };
};
