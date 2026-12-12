class ProjectSearch extends HTMLElement {

    constructor() {
        super();

        //store project data
        this.projects = [];

        //create results display
        this.results = document.createElement("section");

        this.results.hidden = true;


        //create status message
        this.status = document.createElement("p");
        this.status.setAttribute("role", "status");

        //append elements
        this.appendChild(this.results);
        this.appendChild(this.status);
        
        
        
    }


    //observe technology attribute
    static get observedAttributes() {
        return ["technology"];
    }


    //respond when technology changes
    attributeChangedCallback(name, oldValue, newValue) {

        if (name === "technology" && this.projects.length > 0) {
            
            this.displayProjects();
        }
    }


    connectedCallback() {
       
        this.loadProjects();

        //document.addEventListener("project-search", () => {
            
        //    this.displayProjects();
        //});

        //this.displayProjects();
    }


    //Part 1 - fetch project data
    async loadProjects() {

        this.status.textContent = "Loading projects...";

        try {

            const response = await fetch("/api/projects.json");

            if (!response.ok) {
                throw new Error(`HTTP status ${response.status}`);
            }

            const data = await response.json();

            //validate response
            if (!Array.isArray(data?.projects) ||
                !data.projects.every(project =>
                    typeof project.title === "string" &&
                    typeof project.slug === "string" &&
                    Array.isArray(project.technologies) &&
                    project.technologies.every(
                        technology => typeof technology === "string"
                    )
                )) {

                throw new Error("Invalid project data.");
            }

            this.projects = data.projects;

            //this.displayProjects();

           

            this.status.textContent = "Projects loaded successfully.";

            

        } catch (error) {

            console.error("Project request failed:", error);

            this.status.textContent =
                "Unable to load projects. Please try again.";

            const retryButton = document.createElement("button");
            retryButton.textContent = "Retry";

            retryButton.addEventListener("click", () => {
                
                this.loadProjects();
            });

            this.results.replaceChildren(retryButton);

            
        } 
    }


    //Part 2 - filter projects by selected technology
    displayProjects() {

        const technology = this.getAttribute("technology") || "all";

        const matchingProjects = this.projects.filter(project => {

            return technology === "all" ||
                project.technologies.includes(technology);

        });

        this.results.replaceChildren();

        this.results.hidden = false;
        
        

        matchingProjects.forEach(project => {

            const paragraph = document.createElement("p");

            paragraph.textContent =
                `${project.title} — ${project.technologies.join(", ")}`;

            this.results.appendChild(paragraph);
        });

        if (matchingProjects.length === 0) {

            this.results.textContent =
                "No projects found for this technology.";
        }

       
    }

}


//register custom element
customElements.define("project-search", ProjectSearch);