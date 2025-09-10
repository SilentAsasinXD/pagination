let prv = document.querySelector(".prv");
let nxt = document.querySelector(".nxt");
let pages = document.querySelectorAll(".page");
let page = document.querySelector(".page");
let currentPage = 1;
let totalPages = 4;

nxt.addEventListener("click", () => {
    currentPage++;
    updatePages();
});

pages.forEach((page,index) => {
    page.addEventListener("click", () => {
        currentPage = index + 1;
        updatePages();
    })
    });

prv.addEventListener("click", () => {
    currentPage--;
    updatePages();
});

function updatePages() {
    if (currentPage > totalPages) {
        currentPage = totalPages;
        alert("No more pages");
    }else if (currentPage < 1) {
        currentPage = 1;
        alert("No more pages");
    }
    pages.forEach((page, index) => {
        if (index + 1 === currentPage) {
            page.classList.add("active");
        } else {
            page.classList.remove("active");
        }
    });

}
updatePages();