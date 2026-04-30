# TypeScript Student Class Project

## Objective

This project demonstrates a basic TypeScript setup with a `Student` class and interface, showcasing static typing, access modifiers, and compilation to JavaScript. It's designed for beginners learning TypeScript from a Python background.

## What the Project Does

The project implements a `Student` class that manages student information:

- **StudentInterface**: Defines a contract for student objects with properties (`name`, `id`) and methods (`addGrade`, `getAverageGrade`).
- **Student Class**: Implements the interface with:
  - Public properties for `name` and `id`.
  - Private `grades` array.
  - Constructor to initialize the object.
  - `addGrade` method with validation (grades must be 0-100).
  - `getAverageGrade` method to calculate the average.
  - `getInfo` method for formatted output.
- **Usage Example**: Creates a student "Alice", adds grades 85 and 90, and prints the average (87.5).

When run, it outputs: `Student: Alice, ID: 12345, Average Grade: 87.5`

This highlights TypeScript's static typing, interfaces, and access control compared to Python's dynamic approach.

## Quick Summary of the Technology

### What is TypeScript?

TypeScript is a superset of JavaScript that adds optional static types, interfaces, and compile-time checking. It compiles to plain JavaScript and improves developer productivity with better autocomplete, refactoring support, and earlier error detection.

### What is Node.js?

Node.js is a JavaScript runtime built on Chrome's V8 engine that allows TypeScript/JavaScript code to run on the server or command line.

## System Requirements

### Operating System

- Windows (as tested)
- macOS
- Linux

### Tools & Editors

- Node.js and npm
- TypeScript (`typescript` package)
- VS Code with the built-in JavaScript/TypeScript tooling is highly recommended

## Installation & Setup Instructions

### Step 1: Install Node.js and npm

#### On Windows

1. Go to the official Node.js download page: https://nodejs.org/
2. Download and install the LTS version.
3. Make sure the installer updates your PATH.

#### On macOS or Linux

Use the installer from https://nodejs.org/ or install via your package manager:

macOS (Homebrew):

```sh
brew install node
```

Linux (Ubuntu/Debian):

```sh
sudo apt update
sudo apt install nodejs npm
```

### Step 2: Verify the Installation

Close and reopen your terminal so the updated PATH is loaded.

Run:

```sh
node --version
npm --version
```

Expected output should include version numbers such as:

```text
v20.0.0
9.0.0
```

### Step 3: Set Up the TypeScript Project

Create the workspace and install TypeScript:

```sh
npm init -y
npm install --save-dev typescript
npx tsc --init
```

This creates a `package.json` and a `tsconfig.json` for TypeScript compilation.

## Current Workspace Setup

This repository already includes a TypeScript example in `src/student.ts`.

- `src/student.ts` defines a `Student` class and interface.
- The project uses `tsconfig.json` to compile TypeScript into `dist/`.
- You can compile and run the current example with:

```sh
npm install
npx tsc
node dist/student.js
```

- The current output shows a greeting from the student example.

### Recommended npm Scripts

Add the following scripts to `package.json` to make compile-and-run easier:

```json
"scripts": {
  "build": "tsc",
  "start": "node dist/student.js",
  "watch": "tsc --watch"
}
```

Then use these commands:

```sh
npm install
npm run build
npm start
```

If you want faster iteration, use:

```sh
npm run watch
```

### Troubleshooting by Operating System

#### Windows Troubleshooting

If `node` or `npm` is not recognized, verify that the installer added the Node.js binary folder to PATH.

A. Test the full path if needed:

```powershell
where node
where npm
```

B. If the path is missing, add the folder containing `node.exe` and `npm.cmd` to PATH using the Environment Variables settings.

Then reopen the terminal and verify again.

#### macOS/Linux Troubleshooting

If `node` is not found, verify your shell PATH includes the Node.js bin directory.

For example:

```sh
echo $PATH
```

If using a version manager, make sure it is initialized in your shell profile.

## Common Issues & Fixes

| Issue | Cause | Fix |
| --- | --- | --- |
| `npm` or `node` not recognized | Node.js is not installed or not in PATH | Install Node.js and reopen the terminal, or add its binary folder to PATH. |
| TypeScript compile errors | Missing type declarations or incorrect tsconfig settings | Install `@types/*` for relevant packages, enable `strict` in tsconfig, and check module resolution. |

## References

- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/intro.html
- Node.js Documentation: https://nodejs.org/en/docs/
- npm Docs: https://docs.npmjs.com/

## About

This project is a beginner-focused TypeScript example demonstrating classes, interfaces, and static typing. It helps learners transition from Python to TypeScript by highlighting key differences in OOP and type safety.

---

## AI Agents Utilized

- Claude
- Phind
- ChatGPT
- Gemini CLI

---

## Prompts Used in Creation

This section documents the AI prompts that guided the creation of the project files and concepts.

### Prompt 1: Conceptual Overview of TypeScript vs. Python

"I am a Python/FastAPI developer learning TypeScript for backend development. I need a conceptual overview before I touch any code. Please explain clearly and concisely:

- Key philosophical differences between Python and TypeScript.
- What TypeScript was designed to solve that plain JavaScript doesn't solve well.
- How typing, tooling, and runtime behavior work differently.
- The static typing model explained as if teaching a Python dev.

After explaining these, give me:

- 5 small reflection questions I can add to my toolkit.
- 2 examples comparing Python vs TypeScript mental models."

### Prompt 2: Guided Installation and Student Class Implementation

"You are an expert TypeScript tutor. I am a developer proficient in Python + FastAPI and have completed a conceptual overview of TypeScript. Now, I want to implement a Student class with an interface, showcasing TypeScript's OOP features.

Guide me step-by-step to:

- Set up a TypeScript project.
- Define a StudentInterface with name, id, addGrade, and getAverageGrade.
- Implement a Student class with private grades array, validation in addGrade (0-100), and methods to calculate average and get info.
- Compile and run the code, creating a student instance and adding grades.

Explain the code differences from Python, focusing on static typing, interfaces, and access modifiers."

### Prompt 3: Running and Verifying the Code

"Compile the TypeScript code and run it. Ensure it outputs the student info with average grade. Explain what the code does when executed."

---

## Common Issues & Fixes

| Issue | Cause | Fix |
| --- | --- | --- |
| `npm` or `node` not recognized | Node.js is not installed or not in PATH | Install Node.js and reopen the terminal, or add its binary folder to PATH. |
| TypeScript compile errors | Missing type declarations or incorrect tsconfig settings | Install `@types/*` for relevant packages, enable `strict` in tsconfig, and check module resolution. |
| Server runs but browser shows `404 Not Found` | No route is defined for the requested URL | Ensure Express has a matching route, like `app.get('/', ... )` for the root path. |

---

## References

- TypeScript Handbook: https://www.typescriptlang.org/docs/handbook/intro.html
- Node.js Documentation: https://nodejs.org/en/docs/
- Express Guide: https://expressjs.com/en/starter/hello-world.html
- npm Docs: https://docs.npmjs.com/

---

## About

This project is a beginner-focused TypeScript learning toolkit that pairs a CLI MVP with a web server MVP. It is designed to help learners move from command-line TypeScript programming to building a simple interactive backend-powered web application.
