# Prosjekt 2 - Team 17 - FullScreen

Our FullScreen application ...

## Key Features

**Film Cards:**

**Search:**

**Watched-List:**

**Responsive Design:**

## Getting started

To get started with our weather web application, follow these steps:

1. [Clone the repository](https://gitlab.stud.idi.ntnu.no/it2810-h23/Team-17/prosjekt-2.git) to your local machine.

2. Make sure you are in the _fullscreen folder_.

```
cd fullscreen/
```

3. [Install the required dependencies](./fullscreen/package.json) by running

```
npm install
```

4. Launch the application with

```
npm run dev
```

5. A link to a local version of the website will be given in the terminal. Copy and paste this link in the browser of your choosing or open it in your default browser by following:

    Windows: Ctrl + click on link

    Mac: Command + click on link

You will also find an already running [instanse of the application here](http://it2810-17.idi.ntnu.no/project2/)

## Compatibility

The web application has been tested on, and is compatible with, Google Chrome, Safari and Microsoft Edge.

## API

## Code quality

We employ Prettier and ESLint to improve code quality by enhancing readability, consistency and identifying potential issues. Prettier focuses on code formatting and readability, while linting delves deeper into code quality by identifying potential issues and enforcing coding standards.

### Prettier

Prettier is a code formatting tool that ensures a uniform and visually pleasing style, making the code more readable and comprehensible.

### Linting

We use ESLint as the project's linting tool which analyzes the code for potential issues, enforces coding standards, and promotes best practices, enhancing code maintainability and preventing bugs. Run linting by typing the following command in the terminal (Make sure you are in the folder _fullscreen_):

```
npm run lint
```

### Project architecture

Our web application implementation is located in the _src_ folder within the root folder _fullscreen_.
All components are gathered in a _components_ folder as per React project architecture conventions. Every component is located in a dedicated folder containing the source code tsx file and the styling css file. Furthermore, the types we have created to use in this project is located in _src/types_.

We have also decided to separate the tests from the source code by putting tests, coverage, mocking and the setup file in a separate folder called _test_. More info on testing can be found below in this README file.

## Testing

The testing for this application is not complete. As of now, the testing environment is set up and tests are written for the most important functionality.

### Run tests

To run the tests for the project input the following commands in the terminal:

```
cd weather-app/

npm run test
```

To receive a test coverage report:

```
cd weather-app/

npm run coverage
```

### Technical testing

The tests written for this project are implemented using Vitest, a testing framework that is based on the Jest framework and React testing library. The project’s tests can be catagorized as UI tests, service tests, and unit tests.

#### Mocking

#### UI tests

#### Service tests

#### Unit tests

### Usability testing
