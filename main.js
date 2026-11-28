
// ======================================
// GENERATE DISTANCE MATRIX
// ======================================

function generateInputs() {

    const countInput = document.getElementById("customerCount");
    const count = Number(countInput.value);

    // Validate customer count

    if (
        countInput.value.trim() === "" ||
        !Number.isInteger(count) ||
        count < 2 ||
        count > 9
    ) {

        alert("Please enter a whole number between 2 and 9.");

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
                            required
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

    const visualization =
        document.getElementById("routeVisualization");

    if (visualization) {

        visualization.innerHTML =
            "<p>Run an algorithm to view the delivery route.</p>";

    }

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
                        "Please enter all distances in the matrix."
                    );

                }

                const value = Number(input.value);

                if (!Number.isFinite(value) || value < 0) {

                    throw new Error(
                        "Distances must be valid non-negative numbers."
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
                    "Distance from one location to another must equal the reverse distance."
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

        const countInput =
            document.getElementById("customerCount");

        const count = Number(countInput.value);

        if (
            countInput.value.trim() === "" ||
            !Number.isInteger(count) ||
            count < 2 ||
            count > 9
        ) {

            throw new Error(
                "Generate a matrix for 2 to 9 customers first."
            );

        }

        const matrix = getDistanceMatrix(count);

        const algorithmSelect =
            document.getElementById("algorithm");

        const selectedAlgorithm = algorithmSelect.value;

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


        if (results.length === 0) {

            throw new Error(
                "Please select a valid algorithm."
            );

        }

        displayResults(results, matrix);

    }

    catch (error) {

        alert(error.message);

    }

}


// ======================================
// DISPLAY RESULTS
// ======================================

function displayResults(results, matrix) {

    // Check whether all four algorithms are being compared

    const comparingAll = results.length === 4;

    // Find minimum distance

    const bestDistance = Math.min(
        ...results.map(item => item.result.distance)
    );

    let html = `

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

        html += `</div>`;

    // ======================================
    // INTERMEDIATE RESULTS
    // ======================================

    results.forEach(item => {

        if (item.result.steps && item.result.steps.length > 0) {

            html += createIntermediateResultsHTML(item);

        }

    });

    html += `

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
        labels,
        matrix
    );

}


// ======================================
// DELIVERY ROUTE VISUALIZATION
// ======================================

function drawRouteVisualization(route, labels, matrix) {

    const container = document.getElementById("routeVisualization");

    if (!container || !route || route.length < 2) {
        return;
    }

    const width = 850;
    const height = 400;

    const centerX = width / 2;
    const centerY = height / 2;

    const radiusX = 310;
    const radiusY = 140;

    // Remove repeated restaurant at the end
    const uniqueRoute = route.slice(0, -1);

    // Correctly map each location to its name
    const nameByNode = {};

    route.forEach((node, index) => {
        nameByNode[node] = labels[index];
    });

    // Calculate positions
    const points = uniqueRoute.map((node, index) => {

        const angle =
            (2 * Math.PI * index) / uniqueRoute.length
            - Math.PI / 2;

        return {
            x: centerX + radiusX * Math.cos(angle),
            y: centerY + radiusY * Math.sin(angle),
            node: node,
            name: nameByNode[node]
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

    // Draw directional arrows and distance labels
    for (let i = 0; i < points.length; i++) {

        const start = points[i];

        const end = points[(i + 1) % points.length];

        const dx = end.x - start.x;
        const dy = end.y - start.y;

        const length = Math.sqrt(dx * dx + dy * dy);

        // Keep arrows outside the location circles
        const offset = 30;

        const x1 = start.x + (dx / length) * offset;
        const y1 = start.y + (dy / length) * offset;

        const x2 = end.x - (dx / length) * offset;
        const y2 = end.y - (dy / length) * offset;

        // Distance between locations
        const distance = matrix[start.node][end.node];

        // Position distance label near the middle
        const midX = (start.x + end.x) / 2;
        const midY = (start.y + end.y) / 2;

        const perpendicularX = -dy / length;
        const perpendicularY = dx / length;

        const labelX = midX + perpendicularX * 20;
        const labelY = midY + perpendicularY * 20;

        svg += `

            <line
                x1="${x1}"
                y1="${y1}"
                x2="${x2}"
                y2="${y2}"
                stroke="#e76f00"
                stroke-width="3"
                marker-end="url(#routeArrow)"
            />

            <rect
                x="${labelX - 32}"
                y="${labelY - 13}"
                width="64"
                height="25"
                rx="8"
                fill="#fff0df"
            />

            <text
                x="${labelX}"
                y="${labelY + 5}"
                text-anchor="middle"
                font-size="13"
                font-weight="bold"
                fill="#c65a00">

                ${distance.toFixed(2)} KM

            </text>

        `;

    }

    // Draw restaurant and customer locations
    points.forEach(point => {

        const isRestaurant = point.node === 0;

        svg += `

            <circle
                cx="${point.x}"
                cy="${point.y}"
                r="27"
                fill="${isRestaurant ? "#e76f00" : "#fff0df"}"
                stroke="#e76f00"
                stroke-width="3"
            />

            <text
                x="${point.x}"
                y="${point.y + 5}"
                text-anchor="middle"
                font-size="14"
                font-weight="bold"
                fill="${isRestaurant ? "white" : "#333"}">

                ${isRestaurant ? "R" : "C" + point.node}

            </text>

            <text
                x="${point.x}"
                y="${point.y + 47}"
                text-anchor="middle"
                font-size="14"
                font-weight="bold"
                fill="#333">

                ${escapeHTML(point.name)}

            </text>

        `;

    });

    svg += `</svg>`;

    container.innerHTML = svg;

}
// ======================================
// DISPLAY INTERMEDIATE RESULTS
// ======================================

function createIntermediateResultsHTML(item) {

    const result = item.result;
    const steps = result.steps || [];

    let html = `

        <div class="intermediate-results">

            <h2>Intermediate Results - ${escapeHTML(item.name)}</h2>

            <p>
                The following table shows the intermediate calculations
                and their results.
            </p>

            <div class="table-responsive">

                <table class="complexity-table">

                    <thead>
                        <tr>
                            <th>Step</th>
                            <th>Delivery Route</th>
                            <th>Calculation</th>
                            <th>Distance (KM)</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
    `;

    const displayLimit = 100;

    steps.slice(0, displayLimit).forEach((step, index) => {

        const routeNames = getRouteNames(step.route);

        let status = step.status || "Step Completed";

        if (step.isNewBest === true) {
            status = "New Best Route 🏆";
        }

        html += `

            <tr>

                <td>${index + 1}</td>

                <td>
                    ${routeNames.map(escapeHTML).join(" → ")}
                </td>

                <td>
                    ${step.calculation
                        ? escapeHTML(String(step.calculation))
                        : "—"}
                </td>

                <td>
                    ${step.distance.toFixed(2)} KM
                </td>

                <td>
                    <span class="yes">
                        ${escapeHTML(status)}
                    </span>
                </td>

            </tr>

        `;

    });

    html += `

                    </tbody>

                </table>

            </div>

    `;

    if (steps.length > displayLimit) {

        html += `

            <p>
                Showing the first ${displayLimit} steps
                out of ${steps.length} total steps.
            </p>

        `;

    }

    // ======================================
    // DYNAMIC PROGRAMMING TABLE
    // ======================================

    if (result.dpTable && result.dpTable.length > 0) {

        html += `

            <h2>Dynamic Programming - DP Table</h2>

            <p>
                The table shows the minimum cost calculated
                for each subset of customers and current customer.
            </p>

            <div class="table-responsive">

                <table class="complexity-table">

                    <thead>
                        <tr>
                            <th>Subset</th>
                            <th>Current Customer</th>
                            <th>Previous Customer</th>
                            <th>Calculation</th>
                            <th>Minimum Cost (KM)</th>
                        </tr>
                    </thead>

                    <tbody>

        `;

        result.dpTable.forEach(row => {

            const currentName =
                getRouteNames([row.current])[0];

            const previousName =
                typeof row.previous === "number"
                    ? getRouteNames([row.previous])[0]
                    : row.previous;

            html += `

                <tr>

                    <td>${escapeHTML(row.subset)}</td>

                    <td>${escapeHTML(currentName)}</td>

                    <td>${escapeHTML(String(previousName))}</td>

                    <td>
                        ${escapeHTML(row.chosenCalculation || row.calculation)}
                    </td>

                    <td>${row.cost.toFixed(2)} KM</td>

                </tr>

            `;

        });

        html += `

                    </tbody>

                </table>

            </div>

        `;

    }

    // ======================================
    // FINAL DP CALCULATIONS
    // ======================================

    if (result.finalCalculations &&
        result.finalCalculations.length > 0) {

        html += `

            <h2>Final Minimum Cost Calculation</h2>

            <div class="table-responsive">

                <table class="complexity-table">

                    <thead>
                        <tr>
                            <th>Last Customer</th>
                            <th>Calculation</th>
                            <th>Total Distance</th>
                        </tr>
                    </thead>

                    <tbody>

        `;

        result.finalCalculations.forEach(row => {

            const customerName =
                getRouteNames([row.lastNode])[0];

            html += `

                <tr>

                    <td>${escapeHTML(customerName)}</td>

                    <td>${escapeHTML(row.calculation)}</td>

                    <td>${row.distance.toFixed(2)} KM</td>

                </tr>

            `;

        });

        html += `

                    </tbody>

                </table>

            </div>

        `;

    }

    html += `</div>`;

    return html;

}
