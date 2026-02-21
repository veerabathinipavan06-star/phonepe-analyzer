let chart;

function analyze() {

    const file = document.getElementById("fileInput").files[0];

    if (!file) {
        alert("Please upload CSV file");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const text = event.target.result;
        const rows = text.split("\n").slice(1);

        let categories = {};
        let totalSpending = 0;
        let totalIncome = 0;

        rows.forEach(row => {

            const data = row.split(",");

            if (data.length < 3) return;

            const category = data[1].trim();
            const amount = parseFloat(data[2]);

            if (isNaN(amount)) return;

            if (!categories[category]) {
                categories[category] = 0;
            }

            categories[category] += amount;

            // FIXED LOGIC
            if (amount > 0) {
                totalIncome += amount;
            } else {
                totalSpending += Math.abs(amount);
            }

        });

        document.getElementById("spending").innerText = "₹" + totalSpending;
        document.getElementById("income").innerText = "₹" + totalIncome;

        const balance = totalIncome - totalSpending;
        const balanceElement = document.getElementById("balance");

        balanceElement.innerText = "₹" + balance;

        if (balance < 0) {
            balanceElement.style.color = "red";
        } else {
            balanceElement.style.color = "green";
        }

        createChart(categories);
    };

    reader.readAsText(file);
}

function createChart(data) {

    const ctx = document.getElementById("myChart").getContext("2d");

    if (chart) {
        chart.destroy();
    }

    chart = new Chart(ctx, {
        type: "pie",
        data: {
            labels: Object.keys(data),
            datasets: [{
                data: Object.values(data),
                backgroundColor: [
                    "#42a5f5",
                    "#ec407a",
                    "#ffb300",
                    "#66bb6a",
                    "#ab47bc",
                    "#ffa726"
                ]
            }]
        },
        options: {
            plugins: {
                legend: {
                    position: "top"
                }
            }
        }
    });
}