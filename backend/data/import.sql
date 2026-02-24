-- SQL import for TPMS data (users, projects, tasks)
-- Adjust types and constraints as needed for your RDBMS (this is standard PostgreSQL/ MySQL-compatible SQL)

-- Users table
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'user',
  phone VARCHAR(50),
  department VARCHAR(255),
  position VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Projects table
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  owner_email VARCHAR(255),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tasks table
CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  project_title VARCHAR(255),
  assignee_email VARCHAR(255),
  status VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inserts for users (passwords are in plain text from JSON; replace with hashed values before production)
INSERT INTO users (name, email, password, role)
VALUES
  ('Admin User', 'admin@example.com', 'password123', 'admin'),
  ('Test User', 'user@example.com', 'password123', 'user');

-- Inserts for projects
INSERT INTO projects (title, description, owner_email, status)
VALUES
  ('Project Alpha', 'Initial project for onboarding', 'admin@example.com', 'active'),
  ('Project Beta', 'Second project example', 'user@example.com', 'planning');

-- Inserts for tasks
INSERT INTO tasks (title, description, project_title, assignee_email, status)
VALUES
  ('Setup repo', 'Initialize repository and basic CI', 'Project Alpha', 'admin@example.com', 'done'),
  ('Design schema', 'Create initial database schema', 'Project Alpha', 'user@example.com', 'todo');

-- Notes:
-- 1) If importing into MySQL, remove or adjust SERIAL to AUTO_INCREMENT.
-- 2) Replace plain-text passwords with secure hashes before use.
-- 3) You can export this SQL and run it in your DB client to create tables and seed data.
