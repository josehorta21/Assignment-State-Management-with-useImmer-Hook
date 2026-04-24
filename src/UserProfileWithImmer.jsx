import { useImmer } from 'use-immer';
import './UserProfileWithImmer.css';

function UserProfileWithImmer() {
  // State initialized with useImmer — deeply nested structure
  const [userProfile, updateUserProfile] = useImmer({
    name: 'John Doe',
    email: 'john.doe@email.com',
    contactDetails: {
      phone: '555-123-4567',
      address: '123 Main St, Seattle, WA',
    },
    preferences: {
      newsletter: true,
      notifications: false,
    },
  });

  // Input state for the form fields
  const [nameInput, setNameInput] = useImmer('');
  const [phoneInput, setPhoneInput] = useImmer('');
  const [addressInput, setAddressInput] = useImmer('');

  // updateContactDetails — directly mutates nested contactDetails via draft
  const updateContactDetails = (phone, address) => {
    updateUserProfile((draft) => {
      if (phone.trim()) draft.contactDetails.phone = phone.trim();
      if (address.trim()) draft.contactDetails.address = address.trim();
    });
    setPhoneInput('');
    setAddressInput('');
  };

  // updateName — mutates top-level name via draft
  const updateName = (name) => {
    if (!name.trim()) return;
    updateUserProfile((draft) => {
      draft.name = name.trim();
    });
    setNameInput('');
  };

  // toggleNewsletterSubscription — flips newsletter boolean directly on draft
  const toggleNewsletterSubscription = () => {
    updateUserProfile((draft) => {
      draft.preferences.newsletter = !draft.preferences.newsletter;
    });
  };

  // toggleNotifications — flips notifications boolean directly on draft
  const toggleNotifications = () => {
    updateUserProfile((draft) => {
      draft.preferences.notifications = !draft.preferences.notifications;
    });
  };

  return (
    <div className="up-container">
      <h1 className="up-title">👤 User Profile</h1>
      <p className="up-subtitle">Managed with <code>useImmer</code></p>

      {/* ── Update form ─────────────────────── */}
      <div className="up-form">
        <h2 className="up-section-title">Update Profile</h2>

        {/* Name */}
        <div className="up-field-row">
          <div className="up-field">
            <label>Name</label>
            <input
              type="text"
              placeholder={userProfile.name}
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && updateName(nameInput)}
            />
          </div>
          <button className="up-btn" onClick={() => updateName(nameInput)}>
            Update
          </button>
        </div>

        {/* Phone */}
        <div className="up-field-row">
          <div className="up-field">
            <label>Phone</label>
            <input
              type="text"
              placeholder={userProfile.contactDetails.phone}
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
            />
          </div>
        </div>

        {/* Address */}
        <div className="up-field-row">
          <div className="up-field">
            <label>Address</label>
            <input
              type="text"
              placeholder={userProfile.contactDetails.address}
              value={addressInput}
              onChange={(e) => setAddressInput(e.target.value)}
            />
          </div>
        </div>

        <button
          className="up-btn up-btn--full"
          onClick={() => updateContactDetails(phoneInput, addressInput)}
        >
          Update Contact Details
        </button>

        {/* Preferences toggles */}
        <div className="up-toggles">
          <div className="up-toggle-row">
            <div>
              <span className="up-toggle-label">Newsletter Subscription</span>
              <p className="up-toggle-desc">Receive weekly updates via email</p>
            </div>
            <button
              className={`up-toggle-btn ${userProfile.preferences.newsletter ? 'up-toggle-btn--on' : ''}`}
              onClick={toggleNewsletterSubscription}
            >
              {userProfile.preferences.newsletter ? 'ON' : 'OFF'}
            </button>
          </div>

          <div className="up-toggle-row">
            <div>
              <span className="up-toggle-label">Push Notifications</span>
              <p className="up-toggle-desc">Receive in-app notifications</p>
            </div>
            <button
              className={`up-toggle-btn ${userProfile.preferences.notifications ? 'up-toggle-btn--on' : ''}`}
              onClick={toggleNotifications}
            >
              {userProfile.preferences.notifications ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      </div>

      {/* ── Live state display ───────────────── */}
      <div className="up-display">
        <h2 className="up-section-title">Current State</h2>

        <div className="up-group">
          <p className="up-group-label">Basic Info</p>
          <div className="up-row"><span>Name</span><strong>{userProfile.name}</strong></div>
          <div className="up-row"><span>Email</span><strong>{userProfile.email}</strong></div>
        </div>

        <div className="up-group">
          <p className="up-group-label">Contact Details</p>
          <div className="up-row"><span>Phone</span><strong>{userProfile.contactDetails.phone}</strong></div>
          <div className="up-row"><span>Address</span><strong>{userProfile.contactDetails.address}</strong></div>
        </div>

        <div className="up-group">
          <p className="up-group-label">Preferences</p>
          <div className="up-row">
            <span>Newsletter</span>
            <span className={`up-badge ${userProfile.preferences.newsletter ? 'up-badge--on' : 'up-badge--off'}`}>
              {userProfile.preferences.newsletter ? 'Subscribed' : 'Unsubscribed'}
            </span>
          </div>
          <div className="up-row">
            <span>Notifications</span>
            <span className={`up-badge ${userProfile.preferences.notifications ? 'up-badge--on' : 'up-badge--off'}`}>
              {userProfile.preferences.notifications ? 'Enabled' : 'Disabled'}
            </span>
          </div>
        </div>

        {/* Raw state preview */}
        <pre className="up-pre">{JSON.stringify(userProfile, null, 2)}</pre>
      </div>
    </div>
  );
}

export default UserProfileWithImmer;
