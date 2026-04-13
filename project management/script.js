renderInput = document.querySelector("#renderData")
searchElement = document.querySelector("#searchInput")
showProjectsElement  = document.querySelector("#showProjects")

let allProjects = []   

function fetchAPI() {
    fetch(`https://674e84f1635bad45618eebc1.mockapi.io/api/v1/projects`)
        .then(res => res.json())
        .then(data => {
            console.log(data)
            allProjects = data   
            renderData(data)
        })
}

function renderData(projects){
    renderInput.innerHTML = projects.map((proj,i)=>`
         <tr>
            <td>${i+1}</td>

            <td>
                <p><b>${proj.ProjectName}</b></p>
                <p class="text-secondary">${proj.Details}</p>
            </td>

            <td>${proj.Department}</td>
            <td>${proj.priority}</td>
            <td>${proj.status}</td>
            <td>${proj.startDate}</td>
            <td>${proj.EndDate}</td> 
        </tr>  
    `).join('')
}

document.addEventListener('DOMContentLoaded',()=>{
    let thElements = document.querySelectorAll("th");

    thElements.forEach(th => {
        th.style.backgroundColor = "green"; 
        th.style.color = "white";            
    })

    fetchAPI()
})

function showProjects() {
    let value = searchElement.value.toLowerCase()

    //filter 
    let filteredData = allProjects.filter(proj => 
        proj.ProjectName.toLowerCase().includes(value) ||
        proj.Department.toLowerCase().includes(value) ||
        proj.status.toLowerCase().includes(value)||
        proj.priority.toLowerCase().includes(value)
    )

    renderData(filteredData)

    
}

// click pe search
searchElement.addEventListener('click', showProjects)

//  input search show data
searchElement.addEventListener('input', showProjects)

// filter on change
statusFilter.addEventListener("change", () => {

    let value = statusFilter.value.toLowerCase();

    let filteredData = allProjects.filter(proj =>
        value === "" || proj.status.toLowerCase() === value
    );

    renderData(filteredData);
});


