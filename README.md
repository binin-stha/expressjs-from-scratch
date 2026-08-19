# Node.js Server from Scratch

A lightweight HTTP server built with pure Node.js core modules—no frameworks, no dependencies. This project demonstrates server fundamentals including static file serving, routing, request logging, and error handling.

## Overview

This project showcases how to build a functional web server using only Node.js built-in modules (`http`, `fs`, `path`, `events`). It's ideal for learning server-side programming concepts and understanding how frameworks like Express abstract away lower-level HTTP handling.

## Features

- **Framework-Free Architecture**: Uses only Node.js core modules for maximum control and learning value
- **Smart Static File Serving**: Automatically serves files with proper content-type headers
- **Flexible URL Routing**: Handles nested routes, directory indexes, and file extensions intelligently
- **Automatic Request Logging**: Logs all incoming requests with timestamps and unique identifiers
- **Error Tracking**: Maintains separate error logs for debugging and monitoring
- **URL Redirects**: Implements 301 permanent redirects for old page routes
- **JSON Support**: Serves JSON data files with proper content-type headers
- **Image Optimization**: Handles image files efficiently without unnecessary encoding

## Tech Stack

- **Runtime**: Node.js (v14+)
- **Dependencies**:
  - `date-fns` - Date formatting and manipulation
  - `uuid` - Unique identifier generation for request tracking
  - `nodemon` (dev) - Auto-restart server during development

## Project Structure

```
.
├── server.js              # Main HTTP server
├── logEvents.js          # Event-based logging system
├── package.json          # Project metadata and dependencies
├── views/                # HTML templates
│   ├── index.html
│   ├── about.html
│   ├── new-page.html
│   ├── 404.html
│   └── subdir/
│       └── index.html
├── css/                  # Stylesheets
│   ├── style.css
│   ├── about.css
│   └── 404.css
├── img/                  # Static images
├── data/                 # JSON and data files
│   ├── data.json
│   └── data.txt
└── logs/                 # Request and error logs (auto-generated)
    ├── RequstLogs.txt
    └── ErrorLogs.txt
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/binin-stha/nodejs-server-from-scratch.git
cd nodejs-server-from-scratch
```

2. Install dependencies:
```bash
npm install
```

## Usage

### Start the server
```bash
npm start
```
Server runs on port `3500` (or set via `PORT` environment variable)

### Development mode with auto-reload
```bash
npm run dev
```
Uses `nodemon` to restart the server on file changes

### Access the application
- Home: http://localhost:3500/
- About: http://localhost:3500/about
- Subdirectory: http://localhost:3500/subdir/
- JSON API: http://localhost:3500/data/data.json
- 404 Page: Any undefined route

## How It Works

### Server Architecture

The server uses Node.js's native `http` module to handle incoming requests:

1. **Request Parsing**: Analyzes the URL path and file extension
2. **Content-Type Mapping**: Dynamically sets appropriate headers based on file type
3. **File Resolution**: Maps URLs to filesystem paths with smart handling:
   - Root `/` → `views/index.html`
   - Directory URLs ending with `/` → `views/[dir]/index.html`
   - URLs without extensions automatically append `.html`
   - Images and CSS files served from root directories

4. **Static File Serving**: Asynchronously reads and serves files using `fsPromises`

5. **Event-Driven Logging**: Uses Node.js EventEmitter to decouple logging from request handling

### Request Logging

All requests are logged to `logs/RequstLogs.txt` with:
- Timestamp (date and time)
- Unique UUID for request tracking
- HTTP method and URL path

### Error Handling

Errors are captured and logged to `logs/ErrorLogs.txt` with:
- Error type and message
- Timestamp and UUID for correlation
- Automatic log directory creation

### URL Redirection

The server implements 301 permanent redirects:
- `/old.html` → `/new-page.html`
- `/www-page.html` → `/`

## Code Examples

### Serving a File
```javascript
const serveFile = async (filePath, contentType, response) => {
  const rawData = await fsPromises.readFile(filePath, ...);
  response.writeHead(200, { "Content-Type": contentType });
  response.end(data);
};
```

### Event-Based Logging
```javascript
myEmitter.on("log", (msg, fileName) => {
  logEvents(msg, fileName);
});
```

## Environment Variables

- `port` - Server port (default: 3500)

## Learning Outcomes

This project demonstrates:
- HTTP server creation without frameworks
- Async/await patterns with promises
- File system operations
- Event emitters and custom event handling
- Content-type and HTTP header management
- URL routing logic
- Error handling and logging patterns

## Future Enhancements

- Middleware system for request processing
- Query parameter parsing
- POST request body handling
- Session management
- Authentication support
- Database integration

## License

ISC

## Repository

[GitHub Repository](https://github.com/binin-stha/nodejs-server-from-scratch)

## Author

Binin Shrestha
This repo will contain the codes that i will write to create a server using nodejs from scratch and without using any framework like express.
