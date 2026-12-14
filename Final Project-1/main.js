const page = document.body.dataset.page;

const pageMeta = {
    home: {
        title: "Home",
        description: "Welcome to Atari"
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

const ctaContent = {
    home: {
        heading: "Welcome to Atari",
        text: "Tryout the classic games from 1977",
        buttonText: "Shop Now",
        link: "shop.html"
    },
    about: {
        heading: "Learn about Atari",
        text: "Explore are console and games",
        buttonText: "View Products",
        link: "about.html"
    },
    contact: {
        heading: "Explore More",
        text: "Checkout are Products",
        buttonText: "View Products",
        link: "shop.html"
    },
    shop: {
        heading: "You got any Questions?",
        text: "Contact us about a products",
        buttonText: "Contact Us",
        link: "contact.html"
    },
    console: {
        heading: "Need a Contoller?",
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

render("#site-header", createHeader(page));
render("#site-footer", createFooter(siteName));
render("#cta", createCallToAction(ctaContent[page]));

function backToTop(){
    window.scrollTo(0,0);
}