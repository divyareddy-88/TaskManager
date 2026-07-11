export async function fetchSampleTasks() {
    try {
        const response = await fetch("./js/data/sample.json");
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}