import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import PropertyList from "./components/PropertyList/PropertyList";
import Title from "./components/Title/Title";
import AuthPage from "./components/AuthPage/AuthPage";
import SupportChat from "./components/SupportChat/SupportChat";
import properties from "./data/properties";
import "./App.css";
import { useState } from "react";

const App = () => {
  const [page, setPage] = useState("home");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [search, setSearch] = useState({ location: "", bedrooms: "", minRent: "", maxRent: "", type: "" });
  const [visitRequest, setVisitRequest] = useState({ property: "", date: "", time: "" });
  const [visitSubmitted, setVisitSubmitted] = useState(false);
  const [profileDetails, setProfileDetails] = useState(() => {
    const savedProfile = localStorage.getItem("cambridge-profile");
    if (!savedProfile) return { phone: "", city: "", occupation: "", moveInDate: "", preferences: "", notifications: true };
    try {
      return JSON.parse(savedProfile);
    } catch {
      localStorage.removeItem("cambridge-profile");
      return { phone: "", city: "", occupation: "", moveInDate: "", preferences: "", notifications: true };
    }
  });
  const [profileSaved, setProfileSaved] = useState(false);
  const [savedIds, setSavedIds] = useState(() => {
    const savedHomes = localStorage.getItem("cambridge-saved-homes");
    if (!savedHomes) return [];
    try {
      return JSON.parse(savedHomes);
    } catch {
      localStorage.removeItem("cambridge-saved-homes");
      return [];
    }
  });
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("cambridge-user");
    if (!savedUser) return null;
    try {
      return JSON.parse(savedUser);
    } catch {
      localStorage.removeItem("cambridge-user");
      return null;
    }
  });

  const handleAuth = (account) => {
    localStorage.setItem("cambridge-user", JSON.stringify(account));
    setUser(account);
    setPage("account");
  };

  const handleLogout = () => {
    localStorage.removeItem("cambridge-user");
    setUser(null);
    setPage("home");
  };

  const filteredProperties = properties.filter((property) => {
    const locationMatches = property.address.toLowerCase().includes(search.location.toLowerCase());
    const bedroomsMatch = !search.bedrooms || property.bedrooms === Number(search.bedrooms);
    const minRentMatches = !search.minRent || property.rent >= Number(search.minRent);
    const rentMatches = !search.maxRent || property.rent <= Number(search.maxRent);
    const typeMatches = !search.type || property.type.toLowerCase().includes(search.type.toLowerCase());
    return locationMatches && bedroomsMatch && minRentMatches && rentMatches && typeMatches;
  });

  const updateSearch = (event) => {
    setSearch({ ...search, [event.target.name]: event.target.value });
  };

  const applyFilter = (filter) => {
    setSearch({ ...search, ...filter });
    setPage("home");
  };

  const updateVisitRequest = (event) => {
    setVisitRequest({ ...visitRequest, [event.target.name]: event.target.value });
  };

  const submitVisitRequest = (event) => {
    event.preventDefault();
    setVisitSubmitted(true);
  };

  const updateProfile = (event) => {
    const { name, value, type, checked } = event.target;
    setProfileDetails({ ...profileDetails, [name]: type === "checkbox" ? checked : value });
    setProfileSaved(false);
  };

  const saveProfile = (event) => {
    event.preventDefault();
    localStorage.setItem("cambridge-profile", JSON.stringify(profileDetails));
    setProfileSaved(true);
  };

  const toggleSavedHome = (propertyId) => {
    const nextSavedIds = savedIds.includes(propertyId)
      ? savedIds.filter((id) => id !== propertyId)
      : [...savedIds, propertyId];
    setSavedIds(nextSavedIds);
    localStorage.setItem("cambridge-saved-homes", JSON.stringify(nextSavedIds));
  };

  const displayedProperties = page === "favorites"
    ? properties.filter((property) => savedIds.includes(property.id))
    : filteredProperties;

  return (
    <div className="app">
      <Header
        user={user}
        onNavigate={setPage}
        onLogout={handleLogout}
        onSearchOpen={() => setIsSearchOpen(true)}
        onSearchClose={() => setIsSearchOpen(false)}
      />
      {page === "login" || page === "signup" ? (
        <AuthPage mode={page} onSubmit={handleAuth} onNavigate={setPage} />
      ) : page === "account" ? (
        <main className="account-page">
          <section className="account-card">
            <span className="eyebrow">MY ACCOUNT</span>
            <h1>Welcome, {user?.name}</h1>
            <p className="profile-email">{user?.email}</p>
            <div className="profile-summary">
              <span>🏠 Rental profile</span>
              <span>❤️ {savedIds.length} saved homes</span>
              <span>📅 Ready to schedule visits</span>
            </div>
            <form className="profile-form" onSubmit={saveProfile}>
              <h2>Personal details</h2>
              <div className="profile-fields">
                <label>
                  Phone number
                  <input name="phone" value={profileDetails.phone} onChange={updateProfile} placeholder="+91 98765 43210" />
                </label>
                <label>
                  City
                  <input name="city" value={profileDetails.city} onChange={updateProfile} placeholder="Bangalore" />
                </label>
                <label>
                  Occupation
                  <input name="occupation" value={profileDetails.occupation} onChange={updateProfile} placeholder="Software professional" />
                </label>
                <label>
                  Expected move-in date
                  <input name="moveInDate" type="date" value={profileDetails.moveInDate} onChange={updateProfile} />
                </label>
              </div>
              <label>
                Rental preferences
                <textarea
                  name="preferences"
                  value={profileDetails.preferences}
                  onChange={updateProfile}
                  placeholder="Tell us your preferred location, budget, or property type"
                  rows="3"
                />
              </label>
              <label className="notification-option">
                <input name="notifications" type="checkbox" checked={profileDetails.notifications} onChange={updateProfile} />
                Receive booking, payment, and new property notifications
              </label>
              {profileSaved && <p className="profile-success">Profile details saved successfully.</p>}
              <button className="save-profile-button" type="submit">Save profile</button>
            </form>
            <div className="account-actions">
              <button type="button" onClick={() => setPage("home")}>Browse rentals</button>
              <button type="button" className="secondary-button" onClick={() => setPage("favorites")}>Saved homes</button>
              <button type="button" className="secondary-button" onClick={handleLogout}>Log out</button>
            </div>
          </section>
        </main>
      ) : page === "rentals" ? (
        <main className="account-page">
          <section className="account-card rentals-card">
            <span className="eyebrow">MY RENTALS</span>
            <h1>Your rentals</h1>
            <p>Manage your booked homes, visits, and rental agreements from one place.</p>
            <div className="rental-status-card">
              <strong>No active rentals yet</strong>
              <span>Book a property or schedule a visit to see it here.</span>
            </div>
            <div className="account-actions">
              <button type="button" onClick={() => setPage("home")}>Find a property</button>
              <button type="button" className="secondary-button" onClick={() => setPage("favorites")}>Saved homes</button>
            </div>
          </section>
        </main>
      ) : page === "favorites" ? (
        <main>
          <section className="property-section favorites-page">
            <h1>Saved homes</h1>
            <p className="favorites-intro">Your favorite rental properties are saved here.</p>
            {displayedProperties.length ? (
              <PropertyList
                properties={displayedProperties}
                savedIds={savedIds}
                onToggleSave={toggleSavedHome}
              />
            ) : (
              <p className="empty-state">You have not saved any homes yet. Click the heart on a property to save it.</p>
            )}
          </section>
        </main>
      ) : (
        <main>
          <section className="home-hero">
            <Title />
            <p>Find a place you will love to call home.</p>
            {isSearchOpen && (
              <form className="search-panel" onSubmit={(event) => event.preventDefault()}>
                <label>
                  Location
                  <input name="location" value={search.location} onChange={updateSearch} placeholder="Cambridge" />
                </label>
                <label>
                  BHK
                  <select name="bedrooms" value={search.bedrooms} onChange={updateSearch}>
                    <option value="">Any</option>
                    <option value="1">1 BHK</option>
                    <option value="2">2 BHK</option>
                    <option value="3">3 BHK</option>
                    <option value="4">4 BHK</option>
                  </select>
                </label>
                <label>
                  Max rent
                  <input name="maxRent" type="number" value={search.maxRent} onChange={updateSearch} placeholder="$2,500" />
                </label>
                <button type="submit">Search properties</button>
              </form>
            )}
          </section>
          <section className="category-section" aria-label="Property categories">
            <h2>Browse by category</h2>
            <div className="category-list">
              {["1 BHK", "2 BHK", "3 BHK", "Villa", "PG"].map((category) => (
                <button
                  type="button"
                  key={category}
                  onClick={() => setSearch({ ...search, bedrooms: category.match(/\d/)?.[0] || "" })}
                >
                  {category}
                </button>
              ))}
            </div>
          </section>
          <section className="discovery-section">
            <div className="discovery-block">
              <h2>📍 Popular locations</h2>
              <div className="filter-chip-list">
                {["Bangalore", "Whitefield", "Electronic City", "Koramangala", "Indiranagar", "Marathahalli"].map((location) => (
                  <button type="button" key={location} onClick={() => applyFilter({ location })}>{location}</button>
                ))}
              </div>
            </div>
            <div className="discovery-block">
              <h2>💰 Budget-wise rentals</h2>
              <div className="filter-chip-list">
                <button type="button" onClick={() => applyFilter({ minRent: "", maxRent: "10000" })}>Under ₹10K</button>
                <button type="button" onClick={() => applyFilter({ minRent: "10000", maxRent: "20000" })}>₹10K–₹20K</button>
                <button type="button" onClick={() => applyFilter({ minRent: "20000", maxRent: "30000" })}>₹20K–₹30K</button>
                <button type="button" onClick={() => applyFilter({ minRent: "30000", maxRent: "" })}>Above ₹30K</button>
              </div>
            </div>
            <div className="discovery-block">
              <h2>🏢 Property types</h2>
              <div className="filter-chip-list">
                {["Apartment", "House", "Villa", "PG", "Studio", "Furnished"].map((type) => (
                  <button type="button" key={type} onClick={() => applyFilter({ type })}>{type}</button>
                ))}
              </div>
            </div>
            <div className="discovery-block">
              <h2>🛋️ Furnishing & amenities</h2>
              <div className="amenity-list">
                {["Fully furnished", "Semi furnished", "Unfurnished", "Parking", "Wi-Fi", "Lift", "Security", "Gym", "Swimming pool", "Power backup", "CCTV"].map((amenity) => (
                  <span key={amenity}>{amenity}</span>
                ))}
              </div>
            </div>
          </section>
          <section className="property-section">
            <h2>{filteredProperties.length ? "Featured properties" : "No properties found"}</h2>
            <PropertyList
              properties={displayedProperties}
              savedIds={savedIds}
              onToggleSave={toggleSavedHome}
            />
          </section>
          <section className="content-grid">
            <div className="content-card">
              <h2>🔥 Trending properties</h2>
              <p>Most viewed, most liked, and recently added homes chosen by our community.</p>
              <div className="mini-property-list">
                {properties.slice(0, 3).map((property) => <span key={property.id}>⭐ {property.address}</span>)}
              </div>
            </div>
            <div className="content-card">
              <h2>⭐ Top-rated properties</h2>
              <p>Verified homes with trusted ratings and reviews from real renters.</p>
              <div className="rating-line">★★★★★ <strong>4.9/5</strong> · 120+ reviews · ✓ Verified</div>
            </div>
            <div className="content-card">
              <h2>🆕 Recently added</h2>
              <p>Explore new properties and check their availability dates.</p>
              <div className="mini-property-list">
                {properties.slice(-3).map((property) => <span key={property.id}>📅 {property.address} · Available {property.date}</span>)}
              </div>
            </div>
            <div className="content-card visit-card">
              <h2>📅 Schedule a visit</h2>
              {visitSubmitted ? (
                <p className="success-message">Your visit request has been sent. We will confirm the appointment shortly.</p>
              ) : (
                <form onSubmit={submitVisitRequest}>
                  <select name="property" value={visitRequest.property} onChange={updateVisitRequest} required>
                    <option value="">Select a property</option>
                    {properties.map((property) => <option key={property.id} value={property.address}>{property.address}</option>)}
                  </select>
                  <input name="date" type="date" value={visitRequest.date} onChange={updateVisitRequest} required />
                  <input name="time" type="time" value={visitRequest.time} onChange={updateVisitRequest} required />
                  <button type="submit">Request visit</button>
                </form>
              )}
            </div>
          </section>
          <section className="trust-section">
            <div>
              <h2>💬 What renters say</h2>
              <p className="testimonial">⭐⭐⭐⭐⭐<br />“I found my apartment within 2 days.”<br /><strong>— Rahul</strong></p>
            </div>
            <div>
              <h2>🛡️ Trust & safety</h2>
              <div className="trust-list"><span>✓ Verified owners</span><span>✓ Verified properties</span><span>✓ Secure payments</span><span>✓ Customer support</span></div>
            </div>
          </section>
        </main>
      )}
      <Footer />
      <SupportChat />
    </div>
  );
};



// export the App components
export default App;