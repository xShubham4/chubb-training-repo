# Cart Demo

This Angular project is a December 15 training exercise. Its current screen is a live cricket scoreboard that demonstrates RxJS `BehaviorSubject` and multiple subscribers.

## Features

- Add 1, 4, or 6 runs, or reset the score.
- Subscribe and unsubscribe two independent score listeners.
- Each new subscriber immediately receives the current score.
- Subscriptions are cleaned up when the component is destroyed.

## Run locally

Install the dependencies and start the Angular development server:

```bash
npm install
npm start
```

Open `http://localhost:4200/` in your browser. If that port is already in use, start the app on another available port, for example:

```bash
npm start -- --port 4300
```

## Build and test

```bash
npm run build
npm test
```

## Where to look

- `src/app/cricket-score/cricket-score.ts` contains the score stream and subscriber logic.
- `src/app/cricket-score/cricket-score.html` contains the scoreboard and controls.
- `src/app/app.html` renders the cricket-score component.
