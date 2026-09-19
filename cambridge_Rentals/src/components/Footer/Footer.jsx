import "./Footer.css";
//Import the clock icon from the react-icons library
import { Clock } from "lucide-react";

const Footer = () => {
    /** Define the agency opening hour */
    const openingHour = 9;
    /* Define the agency closing hour  */
    const closingHour = 17;
    /* Get the current date and time  */
    const now = new Date();
    /* Extract the current hour from the date (return the hour between 0 and 23 ) */
    const currentHour = now.getHours();
    /* Exact the current day of the week (0 = sunday , 6 = Saturday)*/
    const currentDay = now.getDay();

    /* Check if the current day is a weeday (Monday to Friday) */
    const isWeekday = currentDay >= 1 && currentDay <= 5;
    /* Determine if the agency is open (weeday and within operating hours) */
    const isOpen = isWeekday && currentHour >= openingHour && currentHour < closingHour;
    const statusMessage = isOpen ? "We are open now!" : "We are closed now.";
    const statusClass = isOpen ? "open" : "closed";

    return (
        <footer className="footer">
            <div className="message">
                <Clock className="icon" />
                <span className={`status ${statusClass}`}>{statusMessage}</span>
            </div>
            <div style={{ marginTop: "0.5rem" }}>
                Opening hours: Monday to Friday, {openingHour}am to {closingHour}pm.
            </div>
        </footer>
    );
};


export default Footer;
