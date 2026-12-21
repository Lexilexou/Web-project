# Web Programming Project Report : Pokémon Explorer


## 1. Introduction
For our web programming project, we created a website about Pokémon called Pokémon Explorer.
We chose Pokémon because it is a popular game and it has a free API called PokéAPI.
Our goal was to create a simple website where users can search for Pokémon and discover random Pokémon.
We used HTML, CSS and JavaScript to create our website.

## 2. Our Website
Our website has three pages: Home, Pokédex and Random Pokémon.

### 2.1 Home Page
The home page introduces our website and explains what users can do. It has a navigation menu that allows users to visit the other pages. We also added Pokémon images and buttons to make the website more interesting.

### 2.2 Pokédex Page
On the Pokédex page, users can search for Pokémon by typing their names. The website shows the Pokémon's name, picture, type and category. We used PokéAPI to get this information.

### 2.3 Random Pokémon Page
On this page, users can click a button to discover a random Pokémon.
JavaScript generates a random number, and the website uses this number to get a Pokémon from PokéAPI. The website then shows its name, picture and type.

## 3. How We Made the Website

###3.1 HTML
We used HTML to create the structure of our three pages. We used elements like header, nav and main to organize the content. We also used links to connect the three pages.

###3.2 CSS
We used CSS to design our website. We chose yellow and blue because these colors are cute and  inspired by Pokémon. We used Flexbox to organize the navigation menu and buttons. We also used media queries to make the website work on computers and phones.

### 3.3 JavaScript
We used JavaScript to make our website interactive. For example, users can search for Pokémon or click a button to get a random Pokémon. We used the fetch() function to get information from PokéAPI. JavaScript then displays the information on the page.

### 3.4 PokéAPI
We used PokéAPI because it is free and easy to use. We used two different API endpoints:
/pokemon/ to get Pokémon names, pictures and types.
/pokemon-species/ to get Pokémon categories.
This allows us to show Pokémon information without creating our own database.

## 4. Design and Accessibility

### 4.1 Design
We wanted our website to be simple and easy to use. We chose yellow and blue colors to create a Pokémon style. We also used the same navigation menu on all three pages.

### 4.2 Mobile Version
We wanted our website to work on both computers and phones. We used CSS media queries to change the layout on smaller screens. For example, the navigation menu changes its position on mobile devices.

### 4.3 Accessibility
We tried to make our website accessible to different users. We added alternative text to Pokémon images. We also used clear titles, buttons and links. We added visible 
outlines when users navigate with the keyboard.

## 5. Problems and Solutions
During the project, we had some problems with the mobile version. For example, the navigation menu did not display correctly on smaller screens. We fixed this problem by changing our CSS and using media queries. We also tested our website on different screen sizes to make sure the content was displayed correctly.
Another problem that we had is that we wanted to make Pokémons fight each others in a game, but this idea got scrapped because it was too difficult.

## 6. Conclusion
This project helped us improve our HTML, CSS and JavaScript skills. We learned how to use an API to get information and display it on a website. We also learned how to make a responsive website. In the future, we could add more features, such as Pokémon battles or more detailed Pokémon information. Overall, this project was a good opportunity to practice web programming.
