/* website name*/
const siteName = "Atari 2600";

/* nav links */
const navLinks = [
    {label: "Home", href: "index.html", page: "home"},
    {label: "About", href: "about.html", page: "about"},
    {label: "Contact", href: "contacts.html", page: "contact"},
    {label: "Games", href: "games.html", page: "games"},
    {label: "Store", href: "store.html", page: "store"},
    {label: "Controller", href: "controller.html", page: "controller"},
    {label: "Console", href: "console.html", page: "console"},
];

function escapeAttribute(text){
    return String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function createMetadata(title, description, robots = "index, nofollow"){
    
    const fullTitle = `${title} | ${siteName}`;
    return `
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, inital-scale-1">
        <meta name="robots" content="${escapeAttribute(robots)}">
        <meta name="description" content="${escapeAttribute(description)}">
        <title>${escapeAttribute(fullTitle)}</title>
        `;
}
/* header code */
function createHeader(currentPage){
   
    const links = navLinks
        .map((link) => {
           
            const current = link.page === currentPage ? 'aria-current="page"' : "";
            return `<li><a href="${link.href}" ${current}>${link.label}</a></li>`;
        })
        .join("");
        return `
            <a class="logo" href="index.html">${siteName}</a>
            <nav>
                <menu>
                    ${links}
                </menu>
            </nav>
        `;
}

/* footer code*/
function createFooter(name, year = new Date().getFullYear()){
    return `
        <p>&copy; ${year} ${name}. All rights reserved</p>
        <p>Gaming since 1977</p>
    `;
}
/* call to action */
function createCallToAction(content){
    return `
        <h2>${content.heading}</h2>
        <p>${content.text}</p>
        <a class="button" href="${content.link}">${content.buttonText}</a>
    `;
}

/* creates card  */
function createCard(title, text, image, link){
    return`
        <article class="card">
        <img src="${image}" alt="${title}">
            <h3>${title}</h3>
            <p>${text}</p>
            <a href="${link}"><View Product></a>
        </article>
    `;
}
function render(selector, html){
    const element = document.querySelector(selector);
    if(element === null){
        console.log("Could not find " + selector + " on this page.");
        return;
    }
    element.innerHTML = html;
}
function renderHead(html){
    document.head.insertAdjacentHTML("afterbegin", html);
}