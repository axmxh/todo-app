# TodoApp

Simple Angular TODO app

Demo: https://axmxh.github.io/todo-app/

- for the api I used my json server https://my-json-server.typicode.com/axmxh/todos/data
  so it just static data

- to make this app working fine follow:

- after cloning this repo and go to ./todo-app directory RUN
- uncomment the http://localhost:3000/ in todos.service.ts file and comment my json server url
- npm i
- npm run server --> localhost:3000
- ng s -o --> localhost:4200

- needs Node.js 22.22 or newer (Angular 22)
- `npm test` runs the unit tests with Vitest, `npm run deploy` publishes to GitHub Pages
- use `npm start` (or `npm run build`) instead of a global `ng`
