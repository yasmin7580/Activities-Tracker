const endTime = (time) => {
    if(!time) ""
    return new Date(time.setHours(23, 59, 59, 999)).toISOString()
};

export default endTime;