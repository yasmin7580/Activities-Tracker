

const startTime = (time) => {
    if (!time) return ""
    return new Date(new Date(time).setHours(0, 0, 0, 0)).toISOString()
};

export default startTime;