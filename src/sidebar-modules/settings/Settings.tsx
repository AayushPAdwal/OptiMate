
import { useEffect, useState } from "react";
import "./Settings.css";
type ShopProfileInput = {
  shopName: string;
  address?: string | null;
  mobile1?: string | null;
  mobile2?: string | null;
  whatsapp1?: string | null;
  whatsapp2?: string | null;
  email?: string | null;
  gstin?: string | null;
};
const defaultProfile: ShopProfileInput = {
  shopName: "Ganesh Optician",
  address:
    "Shop No. 2, Sai Samrth CHS, Opp. Savala Hospital, Jivdaya Lane, Barve Nagar, Ghatkopar West, Mumbai, Maharashtra 400086",
  mobile1: "7208181884",
  mobile2: "7208721283",
  whatsapp1: "7208181884",
  whatsapp2: "7208721283",
  email: "optg303@gmail.com",
  gstin: "",
};

export default function Settings() {
  const [form, setForm] = useState<ShopProfileInput>(defaultProfile);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const profile = await window.shopProfileAPI.get();

        if (profile) {
          setForm({
            shopName: profile.shopName,
            address: profile.address ?? "",
            mobile1: profile.mobile1 ?? "",
            mobile2: profile.mobile2 ?? "",
            whatsapp1: profile.whatsapp1 ?? "",
            whatsapp2: profile.whatsapp2 ?? "",
            email: profile.email ?? "",
            gstin: profile.gstin ?? "",
          });

          setLogoPreview(profile.logoDataUrl);
        }
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to load shop profile."
        );
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const updateField = (field: keyof ShopProfileInput, value: string) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setSaving(true);
    setMessage("");
    setError("");

    try {
      const savedProfile = await window.shopProfileAPI.save(form);

      setForm({
        shopName: savedProfile.shopName,
        address: savedProfile.address ?? "",
        mobile1: savedProfile.mobile1 ?? "",
        mobile2: savedProfile.mobile2 ?? "",
        whatsapp1: savedProfile.whatsapp1 ?? "",
        whatsapp2: savedProfile.whatsapp2 ?? "",
        email: savedProfile.email ?? "",
        gstin: savedProfile.gstin ?? "",
      });

      setLogoPreview(savedProfile.logoDataUrl);
      setMessage("Shop profile saved successfully.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save shop profile."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleLogoUpload = async () => {
    setUploading(true);
    setMessage("");
    setError("");

    try {
      const result = await window.shopProfileAPI.uploadLogo();

      if (!result.canceled && result.profile) {
        setLogoPreview(result.profile.logoDataUrl);
        setMessage("Shop logo uploaded successfully.");
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to upload logo."
      );
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return <div className="settings-loading">Loading shop profile...</div>;
  }

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your optical shop information and invoice details.</p>
        </div>
      </div>

      <form onSubmit={handleSave}>
        <section className="settings-card">
          <div className="settings-section-heading">
            <h2>Shop Profile</h2>
            <p>
              These details will be used on your bills and invoices.
            </p>
          </div>

          <div className="shop-logo-section">
            <div className="shop-logo-preview">
              {logoPreview ? (
                <img src={logoPreview} alt="Shop logo" />
              ) : (
                <span>LOGO</span>
              )}
            </div>

            <div className="shop-logo-actions">
              <strong>Shop Logo</strong>
              <p>Upload your shop logo in PNG, JPG or WEBP format.</p>

              <button
                type="button"
                className="settings-secondary-button"
                onClick={handleLogoUpload}
                disabled={uploading}
              >
                {uploading ? "Uploading..." : "Upload / Replace Logo"}
              </button>
            </div>
          </div>

          <div className="settings-divider" />

          <div className="settings-form-grid">
            <div className="settings-field full-width">
              <label htmlFor="shopName">Shop Name *</label>
              <input
                id="shopName"
                value={form.shopName}
                onChange={(e) => updateField("shopName", e.target.value)}
                placeholder="Enter shop name"
                required
              />
            </div>

            <div className="settings-field full-width">
              <label htmlFor="address">Shop Address</label>
              <textarea
                id="address"
                value={form.address ?? ""}
                onChange={(e) => updateField("address", e.target.value)}
                placeholder="Enter complete shop address"
                rows={3}
              />
            </div>

            <div className="settings-field">
              <label htmlFor="mobile1">Mobile Number 1</label>
              <input
                id="mobile1"
                value={form.mobile1 ?? ""}
                onChange={(e) => updateField("mobile1", e.target.value)}
                placeholder="Enter mobile number"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="mobile2">Mobile Number 2</label>
              <input
                id="mobile2"
                value={form.mobile2 ?? ""}
                onChange={(e) => updateField("mobile2", e.target.value)}
                placeholder="Enter alternate mobile number"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="whatsapp1">WhatsApp Number 1</label>
              <input
                id="whatsapp1"
                value={form.whatsapp1 ?? ""}
                onChange={(e) => updateField("whatsapp1", e.target.value)}
                placeholder="Enter WhatsApp number"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="whatsapp2">WhatsApp Number 2</label>
              <input
                id="whatsapp2"
                value={form.whatsapp2 ?? ""}
                onChange={(e) => updateField("whatsapp2", e.target.value)}
                placeholder="Enter alternate WhatsApp number"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                value={form.email ?? ""}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="Enter email address"
              />
            </div>

            <div className="settings-field">
              <label htmlFor="gstin">GSTIN</label>
              <input
                id="gstin"
                value={form.gstin ?? ""}
                onChange={(e) => updateField("gstin", e.target.value)}
                placeholder="Enter GSTIN (optional)"
              />
            </div>
          </div>

          {message && <div className="settings-success">{message}</div>}
          {error && <div className="settings-error">{error}</div>}

          <div className="settings-footer">
            <button
              type="submit"
              className="settings-save-button"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Shop Profile"}
            </button>
          </div>
        </section>
      </form>
    </div>
  );
}
