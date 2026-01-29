# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start` ( IMPORTANT - `npm i` before start please - we always forget npm i)

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page will reload if you make edits.\
You will also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.


### Overview of the project - ignore my grammer please
This project is a lightweight React + TypeScript implementation of a shopping basket that focuses on clear, correct, and maintainable business logic. The pricing engine is separated from the UI and computes totals through a simple pipeline of subtotal calculation, promotional discounts, delivery charges, and final total, following the assessment rules. A “buy one red widget, get the second at half price” offer and delivery thresholds are implemented, with all monetary values handled in integer cents to avoid precision issues, and the minimal UI exists only to demonstrate the basket functionality.

