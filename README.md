# Prosjekt 2 - Team 17 - FullScreen

Our movie web application provides information and recommandations for films. Users can easily explore recommandations on the homepage or find a specific movie by searching with filters and sort options. This intuitive interface allows users to customize the site by logging in with a user and favoritizing specific movies.

## Key Features

**Recommandations:**
On our homepage, you can find movie recommendations. The movies are listed by top-rated movies, the latest releases, and staff-selected cinematic gems. The recommandations make it easy to browse movies to find a great one for your next watch.

**Search:**
Elevate your movie exploration by searching for films in a variety of ways. You can search by movie title, director's name, or even the actors featured in the film. Additionally, you have the option to filter your search results by genre. For added convenience, you can sort your search results alphabetically, by ranking, or by release year.

**User profile and favorites:**
Enhance your experience by either signing in with your existing profile or making new one. Once you're logged in, you'll have the ability to mark your favorite films, which can be easily accessed on your personalized favorites page. This ensures that you can quickly revisit and enjoy your favorite movies whenever you return to the platform.

**Film page:**
Explore the film page, where you can dive into in-depth details about a specific movie. Here, you'll find information on the director, release year, runtime, rating, starring actors, and a concise summary, providing you with a comprehensive overview of the movie.

**Responsive Design:**
Our web application features a responsive design, ensuring seamless functionality and optimal user experience on all screen sizes, from desktop computers to mobile devices.

## Getting started

To get started with our movie web application, follow these steps:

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

## Compatibility

The web application has been tested on, and is compatible with, Google Chrome, Safari and Microsoft Edge.

## Data

The application is currently using data for the [1000 top rated movies on IMDb](https://www.kaggle.com/datasets/harshitshankhdhar/imdb-dataset-of-top-1000-movies-and-tv-shows). We chose this dataset because it had a number of interesting attributes for each of the movies, and because it is a .csv file which was easy for us to parse, and map to a reusable movie type.

### Retrieval of Data

We prioritized front-end functionality for the initial deliverable to showcase the application's core features. Some data retrieval methods from mock data may not be optimal, but our intention was to demonstrate the overall functionality. In the FilmPage.tsx file for instance, data is currently obtained by accessing the pathname, which is a temporary solution. Once we integrate a real database with proper queries, we'll implement a more efficient data retrieval process.

### User generated data

All user generated data is, at this stage, saved using local storage. The data being saved is the favorites of a user and whether a user is logged in or not. At this point in the project, a user can log in with any email and password, because we have decided to wait with the storage of profile details until the database is implemented and because showing how a user can interact with the app was more important.

## State management

For state management we are using the recoil library. This allows us to share states between components using atoms. In our case, recoil has mainly been used to to link the favorite state between the FavoritePage and the Favoritebutton. It has also been used to link the states for search, filter and sort options between the NavBar and SeachPage.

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

### Project architecture

Our web application implementation is located in the _src_ folder within the root folder _fullscreen_.

In the _src_ folder under _parse/csvParser.ts_ you can also find the function used to parse the dataset, and in _recoil/atoms_ you can find the different atoms for state management. Furthermore, in the _utilities_ folder, there are three files containing various util functions used in different components and larger constants not well-suited in the more readable component files.

All components are gathered in the _components_ folder and all pages are located in the _pages_ folder as per React project architecture conventions. Every component and page is located in a dedicated folder containing the source code tsx file and the styling css file. Furthermore, the types we have created to use in this project is located in _src/types_.

On the same level as the _src_ folder, the _public_ folder is located, which houses the dataset and the browser tab icon.

## Testing

The technical testing for this application is not started, as the team chose to focus on making creating the user interface to show how one can interact with the dataset.

Usability testing has been performed on one colorblind person to ensure that the colors used in the application are colorblind accessible. The test subject performed exploratory testing for five minutes, and reported no problems with accessibility of any of the elements in the app.

In the next phase of this project, we will implement more technical tests and more substantial usability testing.
