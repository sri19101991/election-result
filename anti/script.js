const politicalData = [
    {
        state: "Tamil Nadu",
        ruling: "DMK",
        opposition: "AIADMK",
        others: "BJP, TVK"
    },
    {
        state: "Puducherry",
        ruling: "AINRC (NDA)",
        opposition: "Congress + DMK",
        others: "BJP, TVK"
    },
    {
        state: "Kerala",
        ruling: "LDF (CPI-M)",
        opposition: "UDF (Congress)",
        others: "BJP"
    },
    {
        state: "West Bengal",
        ruling: "TMC",
        opposition: "BJP",
        others: "Congress, Left"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('cards-container');

    politicalData.forEach(data => {
        // Create the card container
        const card = document.createElement('div');
        card.className = 'state-card';

        // Card inner HTML
        card.innerHTML = `
            <div class="card-header">
                <h2 class="card-title">${data.state}</h2>
            </div>
            <div class="party-info">
                <div class="info-row">
                    <span class="info-label">Main Ruling Party</span>
                    <span class="info-value">
                        <span class="dot dot-ruling"></span>
                        ${data.ruling}
                    </span>
                </div>
                <div class="info-row">
                    <span class="info-label">Main Opposition</span>
                    <span class="info-value">
                        <span class="dot dot-opp"></span>
                        ${data.opposition}
                    </span>
                </div>
                <div class="info-row">
                    <span class="info-label">Other Key Players</span>
                    <span class="info-value">
                        <span class="dot dot-others"></span>
                        ${data.others}
                    </span>
                </div>
            </div>
        `;

        container.appendChild(card);
    });
});
