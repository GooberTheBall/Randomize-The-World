const SITE_DATA = {
    categories: [
        {
            name: "Numbers",
            tools: [
                { 
                    name: "Random Number Generator",
                    file: "pages/numbers/number.html",
                    description: "A generic random number generator."
                },
                    
                { 
                    name: "Random Uniform Number Generator",
                    file: "pages/numbers/uniform.html",
                    description: "Generates a decimal number between 0 and 1."
                },

                { 
                    name: "Random Binary Number Generator",
                    file: "pages/numbers/binary.html",
                    description: "Generates a random 8-bit binary number."
                },
            ]
        },

        {
            name: "Words",
            tools: [
                { 
                    name: "Random Adjective Generator",
                    file: "pages/words/adjectives.html",
                    description: "Generates a random adjective"
                }
            ]
        },
    ]
};

const SITE_BASE = (function () {
    const s = document.currentScript;
    if (s && s.src) return s.src.replace(/stylecode\.js.*$/, "");
    return window.location.pathname.includes("/pages/") ? "../" : "";
})();

function loadNavbarDiv() {
    $("body").prepend(`
        <nav class="topnav">
            <a class="brand" href="${SITE_BASE}index.html">RTW</a>
            <a href="${SITE_BASE}tools.html">All tools</a>
            <!-- <a href="${SITE_BASE}pages/about.html">About</a> -->
        </nav>
    `);
}

function loadFooterDiv() {
    $("body").append(`
        <div class="footer">
            <p>© 2027 GooberTheBall | Randomize The World | Made randomly</p>
        </div>
    `);
}

// This is where the table is made
function renderTools() {
    const $grid = $("#tool-grid");
    if (!$grid.length) return;

    if (!SITE_DATA.categories.length) {
        $grid.html("<p>No tools yet.</p>");
        return;
    }

    const html = SITE_DATA.categories.map(function (cat) {
        const rows = cat.tools.map(function (tool) {
            return `
                <tr>
                    <td class="tool-name">
                        <a href="${SITE_BASE}${tool.file}">${tool.name}</a>
                    </td>
                    <td class="tool-desc">${tool.description || ""}</td>
                </tr>`;
        }).join("");

        return `
            <section class="category">
                <h2>${cat.name}</h2>
                <table class="tools-table">
                    <thead>
                        <tr><th>Tool</th><th>Description</th></tr>
                    </thead>
                    <tbody>${rows}</tbody>
                </table>
            </section>`;
    }).join("");

    $grid.html(html);
}

$(function () {
    loadNavbarDiv();
    loadFooterDiv();
    if ($("#tool-grid").length) renderTools();
});