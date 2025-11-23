export const generateMockHistory = (courseId, sectionId) => {
    const history = [];
    const now = new Date();

    // Generate 7 days of history
    for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);

        // Random fluctuation
        const openSeats = Math.floor(Math.random() * 10);

        history.push({
            date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            seats: openSeats
        });
    }

    return history;
};
