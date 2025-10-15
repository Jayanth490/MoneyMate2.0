import{ Bar, Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from "chart.js";

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

const barData = {
    labels: ["Food", "Rent", "Utilities", "Transport", "Entertainment"],
    datasets: [
        {
            label: "Monthly Expenses ($)",
            data: [250, 800, 120, 60, 90],
            backgroundColor: [
                "#4e73df",
                "#1cc88a",
                "#36b9cc",
                "#f6c23e",
                "#e74a3b",
            ],
        },
    ],
};

const lineData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May"],
    datasets: [
        {
            label: "Total Expenses Over Months ($)",
            data: [1100, 1250, 980, 1400, 1200],
            borderColor: "#4e73df",
            backgroundColor: "rgba(78, 115, 223, 0.2)",
            fill: true,
            tension: 0.4,
        },
    ],
};

const barOptions = {
    responsive: true,
    plugins: {
        legend: { position: "top" },
        title: { display: true, text: "BudgetBuddy - Expense Analytics" },
    },
};

const lineOptions = {
    responsive: true,
    plugins: {
        legend: { position: "top" },
        title: { display: true, text: "Monthly Expense Trend" },
    },
};

function Demo() {
    return (
        <div style={{ maxWidth: 700, margin: "40px auto", padding: 20 }}>
            <h2>Demo Analytics Dashboard</h2>
            <Bar data={barData} options={barOptions} />
            <div style={{ margin: "40px 0" }}>
                <Line data={lineData} options={lineOptions} />
            </div>
            <div style={{ marginTop: 40 }}>
                <h3>Insights</h3>
                <ul>
                    <li>Rent is the highest expense category.</li>
                    <li>Food and Entertainment are moderate expenses.</li>
                    <li>Utilities and Transport are relatively low.</li>
                    <li>Expenses peaked in April.</li>
                </ul>
            </div>
        </div>
    );
}

export default Demo;