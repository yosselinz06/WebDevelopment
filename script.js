// COnfirm JavaScript is working
console.log("JavaScript is working!");

// Dark Mode Toggle
const darkModeBtn = document.getElementById('darkModebtn');

darkModeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        darkModeBtn.textContent = "Light Mode";
    } else {
        darkModeBtn.textContent = "Dark Mode";
    }
});

//Automatic Year Update in Footer
const year = document.getElementById("year");
year.textContent = new Date().getFullYear();

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(function(link){ // a[href^="#"] selects all anchor tags with href starting with #
    link.addEventListener("click", function(event){
        event.preventDefault();

        const section = document.querySelector(this.getAttribute("href"));

        section.scrollIntoView({
            behavior: "smooth"
        });
    });
});