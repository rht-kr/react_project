import { useState } from "react";
import "./AuthPage.css";

const AuthPage = ({ mode, onSubmit, onNavigate }) => {
    const isLogin = mode === "login";
    const [form, setForm] = useState({ name: "", email: "", password: "" });
    const [error, setError] = useState("");

    const updateField = (event) => {
        setForm({ ...form, [event.target.name]: event.target.value });
    };

    const submitForm = (event) => {
        event.preventDefault();
        if (!form.email || !form.password || (!isLogin && !form.name)) {
            setError("Please complete all required fields.");
            return;
        }
        onSubmit({
            name: isLogin ? form.email.split("@")[0] : form.name,
            email: form.email,
        });
    };

    return (
        <main className="auth-page">
            <section className="auth-card">
                <span className="eyebrow">{isLogin ? "WELCOME BACK" : "CAMBRIDGE RENTALS"}</span>
                <h1>{isLogin ? "Log in to your account" : "Create your account"}</h1>
                <p className="auth-intro">
                    {isLogin ? "Save homes and manage your rental search." : "Save your favourite homes and list properties with ease."}
                </p>
                <form onSubmit={submitForm}>
                    {!isLogin && (
                        <label>
                            Full name
                            <input name="name" value={form.name} onChange={updateField} placeholder="Alex Morgan" />
                        </label>
                    )}
                    <label>
                        Email address
                        <input type="email" name="email" value={form.email} onChange={updateField} placeholder="alex@example.com" />
                    </label>
                    <label>
                        Password
                        <input type="password" name="password" value={form.password} onChange={updateField} placeholder="••••••••" />
                    </label>
                    {error && <p className="form-error">{error}</p>}
                    <button className="auth-submit" type="submit">{isLogin ? "Log in" : "Create account"}</button>
                </form>
                <p className="auth-switch">
                    {isLogin ? "New to Cambridge Rentals?" : "Already have an account?"}{" "}
                    <button type="button" onClick={() => onNavigate(isLogin ? "signup" : "login")}>
                        {isLogin ? "Create an account" : "Log in"}
                    </button>
                </p>
            </section>
        </main>
    );
};

export default AuthPage;
