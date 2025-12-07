function  getTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const sec = seconds % 60;

    const hh = String(hours).padStart(2, '0');
    const mm = String(minutes).padStart(2, '0');
    const ss = String(sec).padStart(2, '0');

    return `${hh}:${mm}:${ss}`;
}
console.log(getTime(Math.floor(process.uptime())));