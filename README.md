# Prosjekt 2 - Team 17 - FullScreen

Our movie web application provides information and recommendations for movies. Users can easily explore recommendations on the homepage or find a specific movie by searching with filters and sort options. This intuitive interface allows users to customize the site by logging in with a user and favoritizing specific movies.

## Key Features

**Recommandations:**
On our homepage, you can find movie recommendations. The movies are listed by top-rated movies, the latest releases, and staff-selected cinematic gems. The recommendations make it easy to browse movies to find a great one for your next watch.

**Search:**
Elevate your movie exploration by searching for movies in a variety of ways. You can search by movie title, director's name, or even the actors featured in the movie. Additionally, you have the option to filter your search results by genre. For added convenience, you can sort your search results alphabetically, by ranking, or by release year.

**Favorites:**
The browser you are using will remember all the favorite movies for you! Go ahead and mark your favorite movies, which can be easily accessed on your personalized favorites page. This ensures that you can quickly revisit and enjoy your favorite movies whenever you return to the platform.

**Movie page:**
Explore the movie page, where you can dive into in-depth details about a specific movie. Here, you'll find information on the director, release year, runtime, rating, starring actors, and a concise summary, providing you with a comprehensive overview of the movie.

**Responsive Design:**
Our web application features a responsive design, ensuring seamless functionality and optimal user experience on all screen sizes, from desktop computers to mobile devices.

## Getting started

To get started with our movie web application, follow these steps:

1. [Clone the repository](https://gitlab.stud.idi.ntnu.no/it2810-h23/Team-17/prosjekt-2.git) to your local machine.

2. Open a new terminal and move to the _backend folder_.

```
cd backend/
```

3. [Install the required dependencies](./backend/package.json) by running

```
npm install
```

4. Launch the backend with

```
npm run dev
```

The backend has started successfully when you see the following:\
\
Connected to MongoDB\
Server ready at http://localhost:4000/

5. Start the frontend app by moving to the _fullscreen folder_.

```
cd fullscreen/
```

6. [Install the required dependencies](./fullscreen/package.json) by running

```
npm install
```

7. Launch the frontend application with

```
npm run dev
```

8. A link to a local version of the website will be given in the terminal. Copy and paste this link in the browser of your choosing or open it in your default browser by following:

    Windows: Ctrl + click on link

    Mac: Command + click on link

## Troubleshooting

### Correct Node Version?

Make sure you are using the correct version of Node which would be **20.5.1**.

### Connected to VPN?

In order to access our application, both from the (vm-link) and from your local host, you have to connect to NTNU’s Eduroam. This means that if you are not connected to Eduroam on one of NTNU’s buildings, you have to use [VPN](https://i.ntnu.no/wiki/-/wiki/Norsk/Installere+VPN).

### Started backend successfully?

There is no point in starting the Frontend (FullScreen folder) if the backend has not been initialized, so make sure you follow the guide in Getting Started Section.

### Technical error message in console

If none of the options above solves your issue, have a look in your browser’s console. Any other technical error messages are only displayed in the console.

### "The requested URL was not found on this server"

If you get this message, check that the URL in your address bar includes "/project2/".

## Technology stack

### Frontend

The frontend of our application is implemented using TypeScript and React. We have used Vite as the build tool. TypeScript ensures strong typing and error checking, which leads to more robust code, while React allows you to create responsive and component-based UIs. Vite provides a fast and efficient development environment, improving the overall performance of your application. We chose these technology because it was the requirement for the project

To manage navigation and routing in our application, we have integrated React Router DOM, which allows for smooth and organized navigation between different components and views. We chose this router as we were familiar with it already. For creating consistent and responsive UI components, we have incorporated React Bootstrap, a library that provides a set of pre-designed, customizable components to enhance the user experience and visual appeal.

### Backend

The backend of our application is built using TypeScript, with MongoDB as the database system and Mongoose as the ODM (Object Data Modeling) library to interact with MongoDB. We have also integrated Apollo Server, which allows us to create a GraphQL API for your application. This enables efficient data retrieval and manipulation. Additionally, Apollo Client is used on the frontend to connect to the GraphQL API provided by Apollo Server.

We chose mongoDB with Mongoose as it was recommended by the student assistants, because of its comprehensive documentation and relative ease of use. Furthermore, we choose Apollo server and client because the documentation was easy to understand, and they were rather simple to implement.

## Compatibility

The web application has been tested on, and is compatible with, Google Chrome, Safari and Microsoft Edge.

## Data

The application uses data based on the [1000 top rated movies on IMDb](https://www.kaggle.com/datasets/harshitshankhdhar/imdb-dataset-of-top-1000-movies-and-tv-shows). We chose this dataset because it had a number of interesting attributes for each of the movies.

### Retrieval of Data

Our data is retrieved from a mongoDB database hosted on a virtual machine (see technology stack for more info).

### User generated data

When a user first visits the web application, a user instance is automatically created in the database. Since we have been told to not have a login-page, we have decided to also store the userId in localstorage. This way, the next time a user visits the webpage, the userId is used to identify the user in the database. In a real-life scenario, we would of course be using a login-page to identify the return of an old user. Alongside the user, a favoritList instance will also be created in the database. This will be used to hold the movies a user has marked as favorites.

## State management

For state management we are using the recoil library. This allows us to share states between components using atoms. In our case, recoil has mainly been used to hold the current userId and an array of favoritList. This way, any component that need to know which movies are favorites, can use the state without having to query to the database everytime.

## Development and project management

### Issues

To keep track of our development tasks, we use Gitlab’s issues. This allows us to structure and organize our tasks for each deliverable. To keep track of the progress on issues, we employ an issue board. The visual columns in the board makes it easy for all team members to keep track of what others are doing and see what tasks are left. When naming the issues we aim to use short, descriptive names with the imperative verb tense. Any additional information is located in the description of the issue. We also use tags to describe the scope and priority of the issue. Example of scopes are documentation, feature, and chore. Priorities range from critical to low. These labels help us get a quick overview of the issue.

### Branches and commits

When completing an issue, we create a new branch for it. This helps us work on new features, address issues, or test new concepts in a controlled part of the project without affecting the main codebase. We name the branches using the following format [issueNum]-description-of-branch, i.e., 34-automated-end-to-end-testing. By adding the issue number to the start of the branch, we connect the issue with the branch which is helpful when creating merge requests (see below).

When coding in the branches we aim to create a commit each time we complete a part of the task. Commits help us track and manage changes, maintain a history of the project, and revert to previous states if needed. Our commits are defined as either feat (feature), fix (bug fix), chore (cleanup) or doc (documentation) We write the commit messages using the following format “#[issueNum] [commitType]: Description of what has happened”, i.e., “#34 doc: Update readme with info about Cypress”. The description in the commit message is written in the imperative verb tense because it lets a developer know what will happen if they revert to that commit.

### Merge requests

Before a branch is merged into main, a merge request is created. We require that at least one person has approved the merge, before it happens. This allows us to intercept overlooked bugs before they make it into main, and keeps us motivated to keep up with coding conventions as we know others will go through our code. In the merge request, we summerize the main changes as well as tagging the issue being completed.

We use the automatically generated name for the merge requests. For branches with one commit it is the commit message, and for multiple commits it is “Resolve” plus the name of the issue referenced in the branch name. In addition, to keep main’s commit log clean and organized, we choose to squash the commits with the merge. This results in main’s commit log containing only the name of the merge, not the commit messages.

## Code quality

We employ Prettier and ESLint to improve code quality by enhancing readability, consistency and identifying potential issues. Prettier focuses on code formatting and readability, while linting delves deeper into code quality by identifying potential issues and enforcing coding standards.

### Prettier

Prettier is a code formatting tool that ensures a uniform and visually pleasing style, making the code more readable and comprehensible. The project is formatted using Prettier as a VS code extension, and it is not configured for the project itself. The use of Prettier can be found by seeing that all files are formatted the same, readable way.

### Linting

We use ESLint as the project's linting tool which analyzes the code for potential issues, enforces coding standards, and promotes best practices, enhancing code maintainability and preventing bugs. Run linting by typing the following command in the terminal (Make sure you are in the folder _fullscreen_):

```
cd fullscreen/
npm install
npm run lint
```

Currently, this project has one lint error and one lint warning. We were not able to fix these problems without causing the app to crash. We will focus on fixing these going forward.

## Project architecture

### Frontend

Our frontend implementation is located in the _src_ folder within the folder _fullscreen_.

In the _src_ folder under _recoil/atoms_ you can find the different atoms for state management. Furthermore, in _utilities_, there are three files containing various util functions used in different components and larger constants not well-suited in the more readable component files.

All components are gathered in a _components_ folder and all pages are located in the _pages_ folder as per React project architecture conventions. Every component and page is located in a dedicated folder containing the source code tsx file and the styling css file. Furthermore, the types we have created to use in this project is located in _src/types_.

On the same level as the _src_ folder, the _public_ folder is located which houses the browser tab icon.

As for now, we only use Cypress for testing, which is its own folder _cypress_ within the folder _fullscreen_. The relevant tests lie in the folder _e2e_.

### Backend

Our backend implementation is located in the _src_ folder within the folder _backend_.

In the _src_ folder under _models_ you can also find the models used in the queries and mutations. Furthermore, in the _db_ folder you’ll find the setup for the Mongoose connection to the database. Also in the _src_ folder is _server.ts_ that instansiates an Apollo server connected by the Mongoose connecttion with the queries and mutations defined in _schema.ts_.

## Accessibility

The FullScreen application prioritizes accessibility by sticking to the Accessibility Guidelines outlined by [W3Schools](https://www.w3schools.com/accessibility/). A fundamental aspect of our approach is to ensure that all HTML tags are appropriately equipped with role names and landmarks. Careful choosing of HTML elements makes it easier for assistive technologies like screen readers to smoothly interact with the elements on our website. In addition, we have strived to use relative units when sizing elements, so that the application also supports text resizing. Moreover, our application is optimized for keyboard navigation, incorporating essential elements such as [Visual Focus](https://www.w3schools.com/accessibility/accessibility_visual_focus.php) and [Skip Links](https://www.w3schools.com/accessibility/accessibility_skip_links.php). By adhering to these guidelines, we not only enhance the user experience for individuals with disabilities but also ensure that they can fully utilize the FullScreen application.

Additionally, we have employed axeDevTools, a google chrome extension, to conduct accessibility scans of our web pages, ensuring that they meet accessibility standards without any issues. Furthermore, we have achieved a perfect accessibility rating of 100% using the Lighthouse testing tool.

## Sustainability

Dark mode offers not only visual comfort, but it also contributes to energy conservation.

In order to mitigate user behavior characterized by frequent navigation between pages, known as the "jojo-behavior", we have incorporated a 'favorite' button in the top-right corner of each movie card. This feature allows users to favorite their movies without the need to access individual movie pages.

Although we acknowledge that the inclusion of videos and images may raise sustainability concerns, they are essential to our application's core functionality. Removing these elements would compromise the intended user experience of our website.

## Testing

The technical testing phase for this application has just begun. We have already conducted initial End-to-End tests with Cypress.

### Usability testing

Usability testing has been performed on one colorblind person to ensure that the colors used in the application are colorblind accessible. The test subject performed exploratory testing for five minutes, and reported no problems with accessibility of any of the elements in the app.

### End-2-End Testing

In the upcoming project phase, we will enhance and expand our testing procedures for E2E-testing.

When deciding on a tool for end-2-end testing, we primarily considered two options: Cypress and Playwright. Our research revealed that Cypress is often recommended for beginners because it’s easy to use, has built-in features, shows real-time results, and has a welcoming community. On the other hand, Playwright, while more powerful and flexible, can be harder to learn and may require more effort for setup and configuration.

Therefore, we chose Cypress for our end-2-end testing tool for two significant reasons. Firstly, it offers straightforward setup and configuration, making it easy for us to get started. Additionally, it includes an integrated test runner, simplifying test writing and execution. Secondly, Cypress provides extensive documentation and an active user community which makes it easier to find resources, get assistance and resolve issues. There are also many tutorials and example projects available that we have found useful to look at.

In order to open Cypress and run the test, you have to ensure that both the backend and frontend are running, see the guide in the **Getting Started section**. Cypress uses localhost:5173 to run its test, so if you use another port than 5173, make sure you update it.

To open Cypress, go into folder _fullscreen_ and insert the following command:

```
npm install
npm run cypress:open
```

A new window will appear and you can follow these steps:

Click on the card with _E2E Testing_
Choose one of the browser
Click on _Start E2E Testing in ‘browserOfYourChoice’ _

The chosen browser should open and show you a list of all the possible test files:

-   favorites.cy.ts - tests for FavoritesPage.tsx
-   home.cy.ts - tests for HomePage.tsx
-   movie.cy.ts - tests for MoviePage.tsx
-   navbar.cy.ts - tests for NavbarSearch.tsx
-   search.cy.ts - tests for SearchPage.tsx

You can run the test by clicking on the file. In a window to the left, you can see all the tests that were run.

Take note that these tests are just in their start phase and are not yet completed.

## Reflection

Since having a login option was not something the examiner would like us to have due to unnecessary time usage for creating a user for all applications, we decided to automatically create a unique user id when the application is visited. This id will be stored in localstorage and will therefore be reused when the user revisits the application. The id is used for a user's favorite list that will be stored in the database. This implementation of favorites would be bad in a real world scenario, since if the user clears his/hers web-data, we would end up with a database that contains a favorite list that no longer would be accessible.

As of now it is possible to filter on genres that do not appear in the movies from the search result. This is something we will fix in the next phase, so that it is not possible to choose a filter that would give zero search results. As a quick fix, we have made the filter-dropdown available in the case of no matching movies to the search query, and added a line saying that the user can try changing the filter to see if there are any matching movies with other genres.

In the VM version of the app, the name of the trailers includes an string of letters and numbers that should not be there. We were not able to fix it for this deliverable, but will work on it going forward.
