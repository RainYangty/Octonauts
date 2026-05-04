export default {
    data: {
        process: 0,
        src: "/common/Oct.png",
        alert: false,
        in_time: 0,
        alert_color: "#C1C6D2"
    },
    click_alert() {
        console.log("click event")
        this.alert_color = "#C1C6D2"
        if (this.alert) {
            this.alert = false
            this.src = "/common/Oct.png"
            clearInterval(this.in_time)
            setTimeout(() => {
                this.process = 0
            }, 1000)
        } else {
            this.alert = true
            this.alert_color = "#F99C3F"
            this.process = 100
            this.src = "/common/Oct_Alert.png"
            this.in_time = setInterval(() => {
                this.process = 0
                setTimeout(() => {
                    this.process = 100
                }, 500)
            }, 1000)
        }
    }
};
