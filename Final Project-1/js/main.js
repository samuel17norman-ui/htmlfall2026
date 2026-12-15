const page = document.body.dataset.page;

/* Title and description for each page */
const pageMeta = {
    home: {
        title: "Home",
        description: "Welcome to Atari 2600"
    },
    about: {
        title: "About",
        description: "Read about the background of the Atari Company"
    },
    contact: {
        title: "Contact",
        description: "Contact us"
    },
    console: {
        title: "Console",
        description: "Atari 2600 Console"
    },
    store: {
        title: "Store",
        description: "Explore our products"
    },
    controller: {
        title: "Attachments",
        description: "Learn about our controller"
    },
    games: {
        title: "Games",
        description: "Explore are Atari games"
    },
};

/* call to action */
const ctaContent = {
    home: {
        heading: "Welcome to Atari 2600",
        text: "Tryout the classic games from 1977",
        buttonText: "Shop Now",
        link: "shop.html"
    },
    about: {
        heading: "Learn about Atari",
        text: "Explore are console and games",
        buttonText: "View Products",
        link: "store.html"
    },
    contact: {
        heading: "Explore More",
        text: "Checkout are Products",
        buttonText: "View Products",
        link: "store.html"
    },
    shop: {
        heading: "You got any Questions?",
        text: "Contact us about our products",
        buttonText: "Contact Us",
        link: "contact.html"
    },
    console: {
        heading: "Need a Controller?",
        text: "Checkout are Controller Now",
        buttonText: "View Controller",
        link: "controller.html"
    },
    controller: {
        heading: "Ready to Play",
        text: "Explore are classic games",
        buttonText: "View Games",
        link: "games.html"
    },
    games: {
        heading: "Thank you for Visiting",
        text: "Thanks for checking out Atari",
        buttonText: "Back to Homepage",
        link: "index.html"
    },

};

const meta = pageMeta[page];
renderHead(createMetadata(meta.title, meta.description, meta.robots));

/* calls to header, call to action and footer */
render("#site-header", createHeader(page));
render("#site-footer", createFooter(siteName));
render("#cta", createCallToAction(ctaContent[page]));

const contactForm = document.querySelector("#contact-form");
/*code to make the contact form */
if(contactForm){
    contactForm.addEventListener("submit", function(event){
        event.preventDefault();
        alert("Thanks for the message!");
        contactForm.reset();
    });
}