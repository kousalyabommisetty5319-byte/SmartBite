// ======================================
// GENERATE DISTANCE MATRIX
// ======================================

function generateInputs() {

    const count = parseInt(
        document.getElementById("customerCount").value
    );

    if (isNaN(count) || count < 2 || count > 9) {

        alert("Enter between 2 and 9 customers.");

        return;

    }


    const restaurantName =
        document.getElementById("restaurantName").value.trim()
        || "Restaurant";


    let names = [restaurantName];

    for (let i = 0; i < count; i++) {

        names.push(
            "Customer " + String.fromCharCode(65 + i)
        );

    }


    let html = `

        <h3>Distance Matrix (KM)</h3>

        <p class="section-description">
            Enter the distance between every pair of locations.
            Distances must be equal in both directions.
        </p>

        <table class="distance-table">

            <tr>

                <th>Location</th>

    `;


    names.forEach(name => {

        html += `<th>${escapeHTML(name)}</th>`;

    });


    html += `</tr>`;


    for (let i = 0; i <= count; i++) {

        html += `<tr>`;

        html += `<th>${escapeHTML(names[i])}</th>`;


        for (let j = 0; j <= count; j++) {

            if (i === j) {

                html += `

                    <td>

                        <input
                            type="number"
                            value="0"
                            disabled
                        >

                    </td>

                `;

            }

            else {

                html += `

                    <td>

                        <input
                            type="number"
                            id="d${i}_${j}"
                            min="0"
                            step="any"
                            placeholder="KM"
                        >

                    </td>

                `;

            }

        }

        html += `</tr>`;

    }


    html += `</table>`;


    document.getElementById("matrixArea").innerHTML = html;

    document.getElementById("result").innerHTML = "";

    document.getElementById("routeVisualization").innerHTML =
        "<p>Run an algorithm to view the delivery route.</p>";

}


// ======================================
// ESCAPE HTML TEXT
// ======================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {

            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"

        };

        return entities[character];

    });

}


// ======================================
// GET DISTANCE MATRIX
// ======================================

function getDistanceMatrix(count) {

    let matrix = [];


    for (let i = 0; i <= count; i++) {

        matrix[i] = [];

        for (let j = 0; j <= count; j++) {

            if (i === j) {

                matrix[i][j] = 0;

            }

            else {

                const input = document.getElementById(
                    `d${i}_${j}`
                );

                if (!input || input.value.trim() === "") {

                    throw new Error(
                        "Please enter all distances."
                    );

                }


                const value = Number(input.value);


                if (!Number.isFinite(value) || value < 0) {

                    throw new Error(
                        "Enter valid non-negative distances."
                    );

                }


                matrix[i][j] = value;

            }

        }

    }


    // Check symmetric distances

    for (let i = 0; i <= count; i++) {

        for (let j = i + 1; j <= count; j++) {

            if (
                Math.abs(
                    matrix[i][j] - matrix[j][i]
                ) > 0.000001
            ) {

                throw new Error(
                    "Distances must be equal in both directions."
                );

            }

        }

    }


    return matrix;

}


// ======================================
// CONVERT ROUTE NUMBERS TO NAMES
// ======================================

function getRouteNames(route) {

    const restaurantName =
        document.getElementById("restaurantName").value.trim()
        || "Restaurant";


    return route.map(index => {

        if (index === 0) {

            return restaurantName;

        }

        return "Customer " + String.fromCharCode(64 + index);

    });

}

// ======================================
// ALGORITHM EXPLANATIONS
// ======================================

const algorithmDetails = {

    brute: {

        name: "Brute Force",

        description:
            "Brute Force checks every possible delivery route and selects the route with the minimum total distance.",

        steps: [

            "Start from the restaurant.",

            "Generate all possible arrangements of customers.",

            "Calculate the total distance of each route.",

            "Compare the distances of all possible routes.",

            "Select the route with the minimum distance.",

            "Return to the restaurant."

        ],

        time: "O(n!)",

        space: "O(n)"

    },


    greedy: {

        name: "Greedy Algorithm",

        description:
            "Greedy selects the nearest unvisited customer at every step to construct a delivery route.",

        steps: [

            "Start from the restaurant.",

            "Find the nearest unvisited customer.",

            "Travel to that customer.",

            "Mark the customer as visited.",

            "Repeat until all customers are visited.",

            "Return to the restaurant."

        ],

        time: "O(n²)",

        space: "O(n)"

    },


    dp: {

        name: "Dynamic Programming",

        description:
            "Dynamic Programming uses previously calculated subproblem results to find the optimal delivery route.",

        steps: [

            "Start from the restaurant.",

            "Represent visited customers using bitmasks.",

            "Calculate the minimum distance for smaller subproblems.",

            "Store calculated results in a DP table or Map.",

            "Reuse previously calculated results instead of repeating work.",

            "Find the minimum total delivery distance.",

            "Reconstruct the optimal route and return to the restaurant."

        ],

        time: "O(n² × 2ⁿ)",

        space: "O(n × 2ⁿ)"

    },


    divide: {

        name: "Divide and Conquer",

        description:
            "Divide and Conquer divides customers into smaller groups, solves each group recursively and combines their routes using a heuristic.",

        steps: [

            "Start with all customers.",

            "Divide the customers into two smaller groups.",

            "Recursively find a route for each group.",

            "Combine the smaller routes in different orders.",

            "Compare the possible combined routes.",

            "Select the best combination based on distance.",

            "Return the final delivery route."

        ],

        time: "O(n log n)",

        space: "O(n log n)"

    }

};


// ======================================
// DISPLAY ALGORITHM EXPLANATION
// ======================================

function displayAlgorithmExplanation(algorithm) {

    const container = document.getElementById(
        "algorithmExplanation"
    );

    if (!container) return;


    // Display all algorithms

    if (algorithm === "all") {

        let html = "";

        Object.keys(algorithmDetails).forEach(key => {

            html += createExplanationCard(
                algorithmDetails[key]
            );

        });

        container.innerHTML = html;

        return;

    }


    const details = algorithmDetails[algorithm];


    if (!details) {

        container.innerHTML =
            "<p>Select an algorithm to view its explanation.</p>";

        return;

    }


    container.innerHTML = createExplanationCard(details);

}


// ======================================
// CREATE EXPLANATION CARD
// ======================================

function createExplanationCard(details) {

    let stepsHTML = "";


    details.steps.forEach((step, index) => {

        stepsHTML += `

            <li>

                <strong>Step ${index + 1}:</strong>

                ${escapeHTML(step)}

            </li>

        `;

    });


    return `

        <div class="algorithm-explanation-card">

            <h3>${escapeHTML(details.name)}</h3>

            <p>
                ${escapeHTML(details.description)}
            </p>

            <h4>Working Steps</h4>

            <ol>

                ${stepsHTML}

            </ol>


            <h4>Complexity Analysis</h4>

            <div class="complexity-container">

                <div class="complexity-box">

                    <strong>Time Complexity</strong>

                    <p>${details.time}</p>

                </div>


                <div class="complexity-box">

                    <strong>Space Complexity</strong>

                    <p>${details.space}</p>

                </div>

            </div>

        </div>

    `;

}


// ======================================
// UPDATE EXPLANATION WHEN ALGORITHM CHANGES
// ======================================

document.addEventListener("DOMContentLoaded", function() {

    const algorithmSelect = document.getElementById(
        "algorithm"
    );

    if (algorithmSelect) {

        displayAlgorithmExplanation(
            algorithmSelect.value
        );


        algorithmSelect.addEventListener("change", function() {

            displayAlgorithmExplanation(
                this.value
            );

        });

    }

});
// ======================================
// OPTIMIZE ROUTE
// ======================================

function optimizeRoute() {

    try {

        const count = parseInt(
            document.getElementById("customerCount").value
        );


        if (isNaN(count) || count < 2 || count > 9) {

            throw new Error(
                "Generate a matrix for 2 to 9 customers first."
            );

        }


        const matrix = getDistanceMatrix(count);


        const selectedAlgorithm =
            document.getElementById("algorithm").value;
            displayAlgorithmExplanation(selectedAlgorithm);


        let results = [];


        // BRUTE FORCE

        if (
            selectedAlgorithm === "brute" ||
            selectedAlgorithm === "all"
        ) {

            results.push({

                name: "Brute Force",

                result: bruteForce(matrix),

                complexity: "O(n!)",

                space: "O(n)"

            });

        }


        // GREEDY

        if (
            selectedAlgorithm === "greedy" ||
            selectedAlgorithm === "all"
        ) {

            results.push({

                name: "Greedy",

                result: greedy(matrix),

                complexity: "O(n²)",

                space: "O(n)"

            });

        }


        // DYNAMIC PROGRAMMING

        if (
            selectedAlgorithm === "dp" ||
            selectedAlgorithm === "all"
        ) {

            results.push({

                name: "Dynamic Programming",

                result: dynamicProgramming(matrix),

                complexity: "O(n² × 2ⁿ)",

                space: "O(n × 2ⁿ)"

            });

        }


        // DIVIDE AND CONQUER

        if (
            selectedAlgorithm === "divide" ||
            selectedAlgorithm === "all"
        ) {

            results.push({

                name: "Divide and Conquer",

                result: divideConquer(matrix),

                complexity: "O(n log n)",

                space: "O(n log n)"

            });

        }


        displayResults(results);

    }

    catch (error) {

        alert(error.message);

    }

}


// ======================================
// DISPLAY RESULTS
// ======================================
function displayResults(results) {

    // Check whether all four algorithms are being compared
    const comparingAll = results.length === 4;

    // Find minimum distance
    const bestDistance = Math.min(
        ...results.map(item => item.result.distance)
    );

    let html = `

        <h2>Delivery Optimization Results</h2>

        <div class="comparison-container">

    `;

    results.forEach(item => {

        const routeNames = getRouteNames(
            item.result.route
        );

        const isBest = Math.abs(
            item.result.distance - bestDistance
        ) < 0.000001;

        html += `

            <div class="comparison-card">

                <h3>${escapeHTML(item.name)}</h3>

                <p>
                    <strong>Delivery Route:</strong>
                </p>

                <p class="route-text">
                    ${routeNames.map(escapeHTML).join(" → ")}
                </p>

                <p>
                    <strong>Total Distance:</strong>
                    ${item.result.distance.toFixed(2)} KM
                </p>

                <p>
                    <strong>Execution Time:</strong>
                    ${item.result.time.toFixed(4)} ms
                </p>

                <p>
                    <strong>Time Complexity:</strong>
                    ${item.complexity}
                </p>

                <p>
                    <strong>Space Complexity:</strong>
                    ${item.space}
                </p>

                ${
                    comparingAll && isBest
                    ? '<span class="best-badge">🏆 Best Distance</span>'
                    : ''
                }

            </div>

        `;

    });

    html += `

        </div>

        <h2 style="margin-top:50px;">
            Algorithm Distance Comparison
        </h2>

        <div class="chart-container">

    `;

    const maxDistance = Math.max(
        ...results.map(item => item.result.distance),
        0.000001
    );

    results.forEach(item => {

        const percentage =
            (item.result.distance / maxDistance) * 100;

        html += `

            <div class="chart-row">

                <p>${escapeHTML(item.name)}</p>

                <div class="chart-background">

                    <div
                        class="chart-bar"
                        style="width:${percentage}%">

                        ${item.result.distance.toFixed(2)} KM

                    </div>

                </div>

            </div>

        `;

    });

    html += `

        </div>

        <h2 style="margin-top:50px;">
            Execution Time Comparison
        </h2>

        <div class="chart-container">

    `;

    const maxTime = Math.max(
        ...results.map(item => item.result.time),
        0.000001
    );

    results.forEach(item => {

        const percentage = Math.max(
            2,
            (item.result.time / maxTime) * 100
        );

        html += `

            <div class="chart-row">

                <p>${escapeHTML(item.name)}</p>

                <div class="chart-background">

                    <div
                        class="chart-bar"
                        style="width:${percentage}%">

                        ${item.result.time.toFixed(4)} ms

                    </div>

                </div>

            </div>

        `;

    });

    html += `</div>`;

    document.getElementById("result").innerHTML = html;


    // Find the shortest route among selected algorithms

    const bestItem = results.reduce((best, current) => {

        return current.result.distance < best.result.distance
            ? current
            : best;

    });

    // Display the shortest route visually

    const labels = getRouteNames(
        bestItem.result.route
    );

    drawRouteVisualization(
        bestItem.result.route,
        labels
    );

}


// ======================================
// DELIVERY ROUTE VISUALIZATION
// ======================================

function drawRouteVisualization(route, labels) {

    const container = document.getElementById(
        "routeVisualization"
    );

    if (!container || !route || route.length < 2) {
        return;
    }


    const width = 800;

    const height = 350;

    const centerX = width / 2;

    const centerY = height / 2;

    const radiusX = 300;

    const radiusY = 110;


    // Remove the repeated final restaurant node
    // because it is the return journey.

    const uniqueRoute = route.slice(0, -1);


    // Calculate node positions

    const points = uniqueRoute.map((node, index) => {

        const angle =
            (2 * Math.PI * index) / uniqueRoute.length
            - Math.PI / 2;

        return {

            x: centerX + radiusX * Math.cos(angle),

            y: centerY + radiusY * Math.sin(angle),

            name: labels[node],

            node: node

        };

    });


    let svg = `

        <svg
            viewBox="0 0 ${width} ${height}"
            xmlns="http://www.w3.org/2000/svg">

            <defs>

                <marker
                    id="routeArrow"
                    markerWidth="10"
                    markerHeight="10"
                    refX="8"
                    refY="3"
                    orient="auto">

                    <polygon
                        points="0 0, 10 3, 0 6"
                        fill="#e76f00"/>

                </marker>

            </defs>

    `;


    // Draw arrows between locations,
    // including the return to the restaurant.

    for (let i = 0; i < points.length; i++) {

        const start = points[i];

        const end = points[(i + 1) % points.length];


        svg += `

            <line

                x1="${start.x}"
                y1="${start.y}"

                x2="${end.x}"
                y2="${end.y}"

                stroke="#e76f00"

                stroke-width="3"

                marker-end="url(#routeArrow)"

            />

        `;

    }


    // Draw location circles and labels

    points.forEach((point, index) => {

        const isRestaurant = point.node === 0;

        const safeName = escapeHTML(point.name);


        svg += `

            <circle

                cx="${point.x}"
                cy="${point.y}"

                r="24"

                fill="${isRestaurant ? "#e76f00" : "#fff0df"}"

                stroke="#e76f00"

                stroke-width="3"

            />


            <text

                x="${point.x}"
                y="${point.y + 5}"

                text-anchor="middle"

                font-size="13"

                font-weight="bold"

                fill="${isRestaurant ? "white" : "#333"}"

            >

                ${isRestaurant ? "R" : "C" + point.node}

            </text>


            <text

                x="${point.x}"
                y="${point.y + 43}"

                text-anchor="middle"

                font-size="13"

                font-weight="bold"

                fill="#333"

            >

                ${safeName}

            </text>

        `;

    });


    svg += `</svg>`;


    container.innerHTML = svg;

}