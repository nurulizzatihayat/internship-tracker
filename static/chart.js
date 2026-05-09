const ctx = document.getElementById('statusChart');

const statusCounts = {
    listed: parseInt(ctx.dataset.listed, 10) || 0,
    applied: parseInt(ctx.dataset.applied, 10) || 0,
    interview: parseInt(ctx.dataset.interview, 10) || 0,
    offered: parseInt(ctx.dataset.offered, 10) || 0,
    rejected: parseInt(ctx.dataset.rejected, 10) || 0,
    accepted: parseInt(ctx.dataset.accepted, 10) || 0
};

new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Listed', 'Applied', 'Interview', 'Offered', 'Rejected', 'Accepted'],
        datasets: [{
            label: 'Applications',
            data: [
                statusCounts.listed,
                statusCounts.applied,
                statusCounts.interview,
                statusCounts.offered,
                statusCounts.rejected,
                statusCounts.accepted
            ],
            backgroundColor: '#ffffff'
        }]
    },
    options: {
        responsive: true,

        plugins: {
            legend: {
                labels: {
                    color: '#ffffff'   // legend text
                }
            }
        },

        scales: {
            x: {
                ticks: {
                    color: '#ffffff'   // X axis labels
                },
                grid: {
                    color: 'rgba(255,255,255,0.2)'
                }
            },
            y: {
                ticks: {
                    color: '#ffffff'   // Y axis numbers
                },
                grid: {
                    color: 'rgba(255,255,255,0.2)'
                }
            }
        }
    }
});