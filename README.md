Build and Preview Instructions

From the root of the project, run the commands:

Install Dependencies:
npm install

Build Website:
npm run build

Preview:
npm run preview

Node version: v26.13.1

Name of generated output folder: /dist

Parts 1 and 2:

The pages share the same basic html layout (Basic.astro). In this shared layout file, there are also shared navigation and footer components. The collection source is a JSON file that stores an entry for each project. The index is located in the /projects folder. In the projects folder page, each project title is a link connected to its details page.

Layout affected pages with links:

Homepage - https://warm-crostata-4b5b58.netlify.app/
Resume - https://warm-crostata-4b5b58.netlify.app/resume/
Interview Response Library - https://warm-crostata-4b5b58.netlify.app/interview_response_library/

Index Page (/projects) - https://warm-crostata-4b5b58.netlify.app/projects/

Details Pages (three total (one per project)): 
 https://warm-crostata-4b5b58.netlify.app/projects/remote-web-server/
 https://warm-crostata-4b5b58.netlify.app/projects/web-project/
 https://warm-crostata-4b5b58.netlify.app/projects/music-generation/

Part 4 Questions

Question 1:

The site is intended for recruiters who are looking for information related to my education in computer science. The vistor's goal would be to explore the information posted on the website and understand the types of projects I have implemented. 

The visitor would likely navigate to the resume page, then the projects page. From there they could click through the project title links to view more information pertaining to each one, or interact with the menu search component to locate a project that utilized a particular technology. Next, they might visit interview response library.

The web component was placed in the projects page it was created specifically to aid in accessbility for retrieving information (select a technology option to find where it was used). If the visitor is looking for my experience with a particular technology (this includes languages), they may select it in the drop down menu. The componenet will display the project associated with the requested technology. Rather than clicking through all projects to find where a certain language was used, they may request it.

At build time, the generator processes the files to generate the html hompaage, resume page, interview response page, project index page, and the individual project detail pages. Astro utilized the shared layout to produce the html pages. The generator reads the collection sources and compiles the information to create the index and details pages. Additionally, Astro creates an api endpoint from the JSON collection source. The generator produces static files. The web componenet runs in the browser and when the page loads, it fetches project information from the generated JSON endpoint and stores the response. When a visitor selects a technology, the component detects the change through its observed attribute and filters the stored project data. It then displays the matching project titles and technologies without requiring a page reload.

Question 2:

 The user navigates to the selection menu and clicks it, creating an API request. An HTTP request is sent to the API. While the request is processing, the space below the button says "Loading projects...". Once the request has processed successfully, the projects are displayed below the menu, then the success message (at the end of the try block, after response was checked): "Project successfully loaded.". To successfully process the request and display the data, the program parses the JSON data received in the API response, then updates page content with the listed project(s). If the request fails (the catch block), an error message is displayed: "Unable to load projects. Please try again.". If JavaScript is disabled, then a message is displayed asking the user to turn it on, if they wish to use the filter component. The rest of the page remains usable - the index and detail pages are still clear and accessible. User selection is saved using localStorage, so when page loads, the same item is still selected (with the displayed data). 


 Question 3:

Progressive enhancement is a development approach where you begin with basic HTML, then add CSS, then interactivity with JavaScript. This is best suited for website. Graceful degradation begins with interactivity, then CSS, then works towards implementing HTML. This is best suited for apps. The website illustrates progressive enhancement by still being accessible and clearly presenting content, reardless of whether or not JavaScript is disabled. When Javascript is disabled only certain interactive features become unavailable. 

Question 4:

If the API is frequently unavailable, you could save the last successful request/response. On error, display an error message and return the last successful response with a timestamp of when is was saved. With this approach, there is at least some type of data shared with the user, rather than constant failure. The technical approach would be to use try-catch blocks and localStorage to save and return the last successful response and time stamp. Potential tradeoff may be performance and execution time. This can be tested and evaluated using the RAIL metrics.

Question 5:

Code used for this question: Base.astro

AI Response screenshots:

![Screenshot #1](public/images/readme_ai_1.png)
![Screenshot #2](public/images/readme_ai_2.png)

The AI recommendation suggested the base layout for html files in general is good and maintainable, mentioning separate Footer and Nav components were a good decision. It is skeptical of the inline scripts in the head tag and at the end of body tag (adds theme.js). There are contradictions where it suggests to consolidate the JavaScript into the theme.js, then other later suggestions to keep the existing organization. To avoid flashing of the wrong theme, I placed the inline script in the head tag to obtain the dark theme setting (if the page reloaded with this theme saved). Otherwise, when theme has not been set (checkbox never set), the page uses the default light theme. The AI suggesstions to consolidate the JavaScript risks displaying the wrong theme at the wrong time. Therefore, current organization seems better for maintainability and defensive design (in terms of incorrect display). This can be tested by temporarily commenting out the code in the head tag, and testing implementation with theme JavaScript in one file. Also test using Dev tools to compare/evaluate metrics, load, and storage.





