import "./Header.css";
import { Heart, House, Search, UserRound, ClipboardList } from "lucide-react";


const Header = ({ user, onNavigate, onLogout, onSearchOpen, onSearchClose }) => {
    return (

        <header className="header">

            { /*Icone House */}
            <button className="item brand brand-button" type="button" onClick={() => onNavigate("home")}>
                <House className="icon" />
                <span>Cambridge Rentals</span>
            </button>

            <nav className="menu-bar" aria-label="Main navigation">
                <button
                    type="button"
                    className="menu-link"
                    onClick={() => {
                        onNavigate("home");
                        onSearchClose();
                    }}
                >
                    <House size={16} />
                    Home
                </button>
                <button
                    type="button"
                    className="menu-link"
                    onClick={() => {
                        onNavigate("home");
                        onSearchOpen();
                    }}
                >
                    <Search size={16} />
                    Search properties
                </button>
                <button
                    type="button"
                    className="menu-link"
                    onClick={() => onNavigate("favorites")}
                >
                    <Heart size={16} />
                    Saved homes
                </button>
                <button
                    type="button"
                    className="menu-link"
                    onClick={() => onNavigate(user ? "rentals" : "login")}
                >
                    <ClipboardList size={16} />
                    My rentals
                </button>
                <button
                    type="button"
                    className="menu-link"
                    onClick={() => onNavigate(user ? "account" : "login")}
                >
                    <UserRound size={16} />
                    Profile
                </button>
            </nav>
            <div className="header-actions">
                {user ? (
                    <>
                        <button className="account-link" type="button" onClick={() => onNavigate("account")}>
                            <UserRound size={17} /> {user.name}
                        </button>
                        <button className="logout-link" type="button" onClick={onLogout}>Log out</button>
                    </>
                ) : (
                    <>
                        <button className="login-link" type="button" onClick={() => onNavigate("login")}>Log in</button>
                        <button className="signup-link" type="button" onClick={() => onNavigate("signup")}>Create account</button>
                    </>
                )}
            </div>

        </header>
    );
};

export default Header;