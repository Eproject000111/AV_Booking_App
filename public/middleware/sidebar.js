
const menuList = (menuResData) => {
    return (req, res, next) => {
        res.locals.menu = [
            { name: "Dashboard", url: "/", color: "text-white" },
            { name: "Booking", url: "/booking", color: "text-white" },
            { name: "Reports", url: "/reports", color: "text-white" },
            { name: "Logout", url: "/logout", color: "text-danger" }
        ];

        next();
    }
}