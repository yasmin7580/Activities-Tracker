const endTime = (time) => {
    if (!time) return ""
    return new Date(new Date(time).setHours(23, 59, 59, 999)).toISOString()
};

export default endTime;