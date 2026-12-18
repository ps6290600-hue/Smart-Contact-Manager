import { useEffect, useMemo, useState } from "react";

import ContactForm from "./Components/ContactForm";
import ContactList from "./Components/ContactList";
import SearchBar from "./Components/Searchbar";
import CategoryFilter from "./Components/CategoryFilter";
import Dashboard from "./Components/Dashboard";
import DuplicateDetector from "./Components/DuplicateDetector";
import Analytics from "./Components/Analytics";
import Notes from "./Components/Notes";
import RecycleBin from "./Components/RecycleBin";

function App() {
  // ---------------- CONTACTS ----------------

  const [contacts, setContacts] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("smartContacts") || "[]"
      );
    } catch {
      return [];
    }
  });

  // ---------------- RECYCLE BIN ----------------

  const [deletedContacts, setDeletedContacts] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("deletedContacts") || "[]"
      );
    } catch {
      return [];
    }
  });

  // ---------------- BLOCKED CONTACTS ----------------

  const [blockedContacts, setBlockedContacts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("blockedContacts") || "[]");
    } catch {
      return [];
    }
  });

  // ---------------- UI ----------------

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const [editingContact, setEditingContact] = useState(null);
  const [notesContact, setNotesContact] = useState(null);

  const [page, setPage] = useState("contacts");

  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("smartTheme") === "dark");
  const [accentTheme, setAccentTheme] = useState(() => localStorage.getItem("smartAccent") || "teal");
  const [language, setLanguage] = useState(() => localStorage.getItem("smartLanguage") || "en");

  const translations = {
    en: { contacts: "Contacts", favorites: "Favourites", groups: "Groups", blocked: "Blocked contacts", duplicates: "Duplicate finder", analytics: "Insights", recycle: "Recently deleted", settings: "Settings", library: "LIBRARY", savedDevice: "Saved on this device", personalSpace: "YOUR PERSONAL SPACE", savedLocally: "Saved locally", overview: "CONTACT OVERVIEW", welcome: "Keep everyone in one place.", welcomeText: "Organise the people who matter, your way.", peopleSaved: "people saved", directory: "YOUR DIRECTORY", shortlist: "YOUR SHORTLIST", organise: "ORGANISE PEOPLE", favouritePeople: "Favourite people", browseGroups: "Browse by group", allContacts: "All your contacts", privacy: "PRIVACY & CONTROL", blockedHelp: "People you have blocked are kept here until you unblock them.", noBlocked: "No blocked contacts", noBlockedHelp: "Contacts you block will appear here.", unblock: "Unblock", preferences: "PREFERENCES", appSettings: "Application settings", settingsIntro: "Personalise how SmartContact looks and manage your saved information.", appearance: "Appearance", appearanceHelp: "Choose a comfortable display theme.", light: "Switch to light", dark: "Switch to dark", colour: "Colour theme", colourHelp: "Choose a subtle accent colour for your workspace.", manageBlocked: "Manage blocked", language: "Language", languageHelp: "Choose the language used in the app.", storage: "On-device storage", storageHelp: "Your contacts, blocked list, recycle bin and appearance preference are stored in this browser using Local Storage. Clearing browser data may remove them.", footer: "Personal contact management", searchHint: "Search contacts", addContact: "Add contact", contactsCount: "contacts" },
    hi: { contacts: "संपर्क", favorites: "पसंदीदा", groups: "समूह", blocked: "ब्लॉक किए गए संपर्क", duplicates: "डुप्लिकेट खोजें", analytics: "जानकारी", recycle: "हाल ही में हटाए गए", settings: "सेटिंग्स", library: "मेन्यू", savedDevice: "इस डिवाइस में सेव", personalSpace: "आपकी निजी जगह", savedLocally: "लोकल में सेव", overview: "संपर्क विवरण", welcome: "सभी संपर्क एक जगह रखें।", welcomeText: "अपने जरूरी लोगों को आसानी से व्यवस्थित करें।", peopleSaved: "संपर्क सेव हैं", directory: "आपकी संपर्क सूची", shortlist: "आपके पसंदीदा", organise: "संपर्क व्यवस्थित करें", favouritePeople: "पसंदीदा लोग", browseGroups: "समूह देखें", allContacts: "सभी संपर्क", privacy: "प्राइवेसी और नियंत्रण", blockedHelp: "ब्लॉक किए गए संपर्क यहां दिखाई देंगे।", noBlocked: "कोई ब्लॉक संपर्क नहीं", noBlockedHelp: "आपके ब्लॉक किए गए संपर्क यहां दिखेंगे।", unblock: "अनब्लॉक करें", preferences: "प्राथमिकताएं", appSettings: "ऐप सेटिंग्स", settingsIntro: "SmartContact का रूप और अपनी जानकारी व्यवस्थित करें।", appearance: "दिखावट", appearanceHelp: "अपनी पसंद की थीम चुनें।", light: "लाइट मोड करें", dark: "डार्क मोड करें", colour: "रंग थीम", colourHelp: "अपने ऐप के लिए हल्का रंग चुनें।", manageBlocked: "ब्लॉक संपर्क देखें", language: "भाषा", languageHelp: "ऐप में दिखाई देने वाली भाषा चुनें।", storage: "डिवाइस में सेव जानकारी", storageHelp: "आपके संपर्क, ब्लॉक सूची, रीसायकल बिन और थीम इस ब्राउज़र में सेव हैं। ब्राउज़र डेटा हटाने पर ये मिट सकते हैं।", footer: "संपर्क प्रबंधन ऐप", searchHint: "संपर्क खोजें", addContact: "संपर्क जोड़ें", contactsCount: "संपर्क" },
    bn: { contacts: "পরিচিতি", favorites: "পছন্দের", groups: "গ্রুপ", blocked: "ব্লক করা পরিচিতি", duplicates: "ডুপ্লিকেট খুঁজুন", analytics: "ইনসাইটস", recycle: "সম্প্রতি মুছে ফেলা", settings: "সেটিংস", library: "মেনু", savedDevice: "এই ডিভাইসে সেভ", personalSpace: "আপনার ব্যক্তিগত জায়গা", savedLocally: "লোকালি সেভ", overview: "পরিচিতির সারাংশ", welcome: "সব পরিচিতি এক জায়গায় রাখুন।", welcomeText: "আপনার প্রয়োজনীয় মানুষদের সহজে সাজিয়ে রাখুন।", peopleSaved: "জন সেভ করা", directory: "আপনার পরিচিতি তালিকা", shortlist: "আপনার পছন্দের", organise: "পরিচিতি সাজান", favouritePeople: "পছন্দের মানুষ", browseGroups: "গ্রুপ দেখুন", allContacts: "সব পরিচিতি", privacy: "গোপনীয়তা ও নিয়ন্ত্রণ", blockedHelp: "ব্লক করা পরিচিতিগুলি এখানে থাকবে।", noBlocked: "কেউ ব্লক করা নেই", noBlockedHelp: "আপনি যাদের ব্লক করবেন তারা এখানে দেখাবে।", unblock: "আনব্লক", preferences: "পছন্দসমূহ", appSettings: "অ্যাপ সেটিংস", settingsIntro: "SmartContact-এর চেহারা ও সংরক্ষিত তথ্য নিয়ন্ত্রণ করুন।", appearance: "দেখতে কেমন হবে", appearanceHelp: "আপনার পছন্দের থিম বেছে নিন।", light: "লাইট মোড", dark: "ডার্ক মোড", colour: "রঙের থিম", colourHelp: "অ্যাপের জন্য একটি নরম রঙ বেছে নিন।", manageBlocked: "ব্লক তালিকা দেখুন", language: "ভাষা", languageHelp: "অ্যাপে ব্যবহৃত ভাষা বেছে নিন।", storage: "ডিভাইসে সংরক্ষিত", storageHelp: "আপনার পরিচিতি, ব্লক তালিকা, রিসাইকেল বিন ও থিম এই ব্রাউজারে সংরক্ষিত। ব্রাউজারের ডেটা মুছলে এগুলি হারাতে পারেন।", footer: "পরিচিতি ব্যবস্থাপনা অ্যাপ", searchHint: "পরিচিতি খুঁজুন", addContact: "পরিচিতি যোগ করুন", contactsCount: "টি পরিচিতি" }
  };
  const t = (key) => translations[language]?.[key] || translations.en[key] || key;

  // ---------------- SAVE TO LOCAL STORAGE ----------------

  useEffect(() => {
    localStorage.setItem(
      "smartContacts",
      JSON.stringify(contacts)
    );
  }, [contacts]);

  useEffect(() => {
    localStorage.setItem(
      "deletedContacts",
      JSON.stringify(deletedContacts)
    );
  }, [deletedContacts]);

  useEffect(() => {
    localStorage.setItem("blockedContacts", JSON.stringify(blockedContacts));
  }, [blockedContacts]);

  useEffect(() => { localStorage.setItem("smartTheme", darkMode ? "dark" : "light"); }, [darkMode]);
  useEffect(() => { localStorage.setItem("smartAccent", accentTheme); }, [accentTheme]);
  useEffect(() => { localStorage.setItem("smartLanguage", language); }, [language]);

  // ---------------- ADD / EDIT CONTACT ----------------

  const saveContact = (data) => {
    const now = new Date().toISOString();

    if (editingContact) {
      setContacts((previousContacts) =>
        previousContacts.map((contact) =>
          contact.id === editingContact.id
            ? {
                ...contact,
                ...data,
                updatedAt: now,
              }
            : contact
        )
      );

      setEditingContact(null);
      return;
    }

    const newContact = {
      id: Date.now().toString(),
      name: data.name,
      phone: data.phone,
      email: data.email || "",
      work: data.work || "",
      category: data.category || "Friend",
      tags: data.tags || [],
      priority: data.priority || "Medium",
      favorite: false,
      notes: "",
      createdAt: now,
      updatedAt: now,
    };

    setContacts((previousContacts) => [
      newContact,
      ...previousContacts,
    ]);
  };

  // ---------------- DELETE ----------------

  const deleteContact = (id) => {
    const contact = contacts.find(
      (item) => item.id === id
    );

    if (!contact) return;

    const confirmDelete = window.confirm(
      `Move ${contact.name} to Recycle Bin?`
    );

    if (!confirmDelete) return;

    const deletedContact = {
      ...contact,
      deletedAt: new Date().toISOString(),
    };

    setDeletedContacts((previous) => [
      deletedContact,
      ...previous,
    ]);

    setContacts((previous) =>
      previous.filter(
        (contactItem) => contactItem.id !== id
      )
    );
  };

  // ---------------- RESTORE ----------------

  const restoreContact = (id) => {
    const contact = deletedContacts.find(
      (item) => item.id === id
    );

    if (!contact) return;

    const restoredContact = {
      ...contact,
    };

    delete restoredContact.deletedAt;

    setContacts((previous) => [
      restoredContact,
      ...previous,
    ]);

    setDeletedContacts((previous) =>
      previous.filter(
        (item) => item.id !== id
      )
    );
  };

  // ---------------- PERMANENT DELETE ----------------

  const permanentDelete = (id) => {
    const confirmDelete = window.confirm(
      "Delete this contact permanently?"
    );

    if (!confirmDelete) return;

    setDeletedContacts((previous) =>
      previous.filter(
        (item) => item.id !== id
      )
    );
  };

  // ---------------- EMPTY RECYCLE BIN ----------------

  const emptyBin = () => {
    const confirmEmpty = window.confirm(
      "Permanently delete all contacts from Recycle Bin?"
    );

    if (!confirmEmpty) return;

    setDeletedContacts([]);
  };

  // ---------------- FAVORITE ----------------

  const toggleFavorite = (id) => {
    setContacts((previous) =>
      previous.map((contact) =>
        contact.id === id
          ? {
              ...contact,
              favorite: !contact.favorite,
            }
          : contact
      )
    );
  };

  // ---------------- BLOCK / UNBLOCK ----------------

  const blockContact = (id) => {
    const contact = contacts.find((item) => item.id === id);
    if (!contact) return;
    if (!window.confirm(`Block ${contact.name}?`)) return;

    setBlockedContacts((previous) => {
      if (previous.some((item) => item.id === id)) return previous;
      return [{ ...contact, blockedAt: new Date().toISOString() }, ...previous];
    });
    setContacts((previous) => previous.filter((item) => item.id !== id));
  };

  const unblockContact = (id) => {
    const contact = blockedContacts.find((item) => item.id === id);
    if (!contact) return;
    const restored = { ...contact };
    delete restored.blockedAt;
    setContacts((previous) => [restored, ...previous]);
    setBlockedContacts((previous) => previous.filter((item) => item.id !== id));
  };

  // ---------------- NOTES ----------------

  const saveNotes = (id, notes) => {
    setContacts((previous) =>
      previous.map((contact) =>
        contact.id === id
          ? {
              ...contact,
              notes: notes,
              updatedAt: new Date().toISOString(),
            }
          : contact
      )
    );
  };

  // ---------------- CATEGORIES ----------------

  const categories = useMemo(() => {
    const categoryList = contacts
      .map((contact) => contact.category)
      .filter(Boolean);

    return [...new Set(categoryList)];
  }, [contacts]);

  // ---------------- SMART SEARCH ----------------

  const filteredContacts = useMemo(() => {
    const searchText = search
      .toLowerCase()
      .trim();

    return contacts.filter((contact) => {
      const searchableText = [
        contact.name || "",
        contact.phone || "",
        contact.email || "",
        contact.category || "",
        ...(contact.tags || []),
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        searchableText.includes(searchText);

      const matchesCategory =
        selectedCategory === "All" ||
        contact.category === selectedCategory;

      return (
        matchesSearch &&
        matchesCategory
      );
    });
  }, [
    contacts,
    search,
    selectedCategory,
  ]);

  // ---------------- MERGE DUPLICATES ----------------

  const mergeContacts = (first, second) => {
    const confirmMerge = window.confirm(
      `Merge ${first.name} and ${second.name}?`
    );

    if (!confirmMerge) return;

    const mergedContact = {
      ...first,

      email:
        first.email || second.email || "",

      tags: [
        ...new Set([
          ...(first.tags || []),
          ...(second.tags || []),
        ]),
      ],

      notes: [
        first.notes || "",
        second.notes || "",
      ]
        .filter(Boolean)
        .join("\n"),

      favorite:
        first.favorite || second.favorite,

      priority:
        first.priority || second.priority,
    };

    setContacts((previous) =>
      previous
        .map((contact) =>
          contact.id === first.id
            ? mergedContact
            : contact
        )
        .filter(
          (contact) =>
            contact.id !== second.id
        )
    );
  };

  // ---------------- EXPORT JSON ----------------

  const exportJSON = () => {
    const data = JSON.stringify(
      contacts,
      null,
      2
    );

    const blob = new Blob([data], {
      type: "application/json",
    });

    downloadFile(
      blob,
      "smart-contacts-backup.json"
    );
  };

  // ---------------- EXPORT CSV ----------------

  const exportCSV = () => {
    const headers = [
      "Name",
      "Phone",
      "Email",
      "Category",
      "Tags",
      "Priority",
    ];

    const rows = contacts.map((contact) => [
      contact.name || "",
      contact.phone || "",
      contact.email || "",
      contact.category || "",
      (contact.tags || []).join("|"),
      contact.priority || "",
    ]);

    const csvRows = [
      headers,
      ...rows,
    ].map((row) =>
      row
        .map(
          (value) =>
            `"${String(value).replace(
              /"/g,
              '""'
            )}"`
        )
        .join(",")
    );

    const csv = csvRows.join("\n");

    const blob = new Blob([csv], {
      type: "text/csv",
    });

    downloadFile(
      blob,
      "smart-contacts.csv"
    );
  };

  // ---------------- DOWNLOAD HELPER ----------------

  const downloadFile = (blob, filename) => {
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = filename;

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    URL.revokeObjectURL(url);
  };

  // ---------------- PAGE ----------------

  const navItems = [
    { id: "contacts", icon: "▦", label: t("contacts") },
    { id: "favorites", icon: "☆", label: t("favorites") },
    { id: "groups", icon: "◉", label: t("groups") },
    { id: "blocked", icon: "⊘", label: t("blocked") },
    { id: "duplicates", icon: "⌕", label: t("duplicates") },
    { id: "analytics", icon: "▥", label: t("analytics") },
    { id: "recycle", icon: "▤", label: t("recycle") },
  ];

  const visibleContacts = page === "favorites"
    ? filteredContacts.filter((contact) => contact.favorite)
    : filteredContacts;

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div><strong>SmartContact</strong><span>PERSONAL DIRECTORY</span></div>
        </div>
        <div className="sidebar-label">{t("library")}</div>
        <nav className="side-navigation" aria-label="Main navigation">
          {navItems.map((item) => (
            <button key={item.id} className={page === item.id ? "side-link active" : "side-link"}
              onClick={() => { setPage(item.id); setSearch(""); setSelectedCategory("All"); }}>
              <span className="side-icon">{item.icon}</span><span>{item.label}</span>
              {item.id === "contacts" && <small>{contacts.length}</small>}
              {item.id === "blocked" && blockedContacts.length > 0 && <small>{blockedContacts.length}</small>}
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <button className={page === "settings" ? "side-link active" : "side-link"} onClick={() => setPage("settings")}>
            <span className="side-icon">⚙</span><span>{t("settings")}</span>
          </button>
          <div className="sidebar-note"><span className="status-dot"></span> {t("savedDevice")}</div>
        </div>
      </aside>

      <div className={`app-main theme-${accentTheme}`}>
        <header className="topbar">
          <div><p className="eyebrow">{t("personalSpace")}</p>
            <h1>{({ contacts: t("contacts"), favorites: t("favorites"), groups: t("groups"), blocked: t("blocked"), duplicates: t("duplicates"), analytics: t("analytics"), recycle: t("recycle"), settings: t("settings") })[page]}</h1>
          </div>
          <div className="topbar-actions">
            <span className="saved-indicator"><span className="status-dot"></span> {t("savedLocally")}</span>
            <button className="theme-btn" onClick={() => setDarkMode((previous) => !previous)}>{darkMode ? `☀ ${t("light")}` : `☾ ${t("dark")}`}</button>
          </div>
        </header>

        <main className="container">
          {(page === "contacts" || page === "favorites" || page === "groups") && (
            <>
              <section className="welcome-strip">
                <div><span className="eyebrow">{t("overview")}</span><h2>{t("welcome")}</h2><p>{t("welcomeText")}</p></div>
                <div className="welcome-count"><strong>{contacts.length}</strong><span>{t("peopleSaved")}</span></div>
              </section>
              <Dashboard contacts={contacts} deletedContacts={deletedContacts} />
              <div className="contact-workspace">
                <div className="form-column"><ContactForm onSave={saveContact} editingContact={editingContact} onCancel={() => setEditingContact(null)} /></div>
                <section className="contacts-column">
                  <div className="section-heading">
                    <div><span className="eyebrow">{page === "favorites" ? t("shortlist") : page === "groups" ? t("organise") : t("directory")}</span>
                      <h2>{page === "favorites" ? t("favouritePeople") : page === "groups" ? t("browseGroups") : t("allContacts")}</h2></div>
                    <span className="count-pill">{visibleContacts.length} {t("contactsCount")}</span>
                  </div>
                  {page !== "favorites" && <><SearchBar search={search} setSearch={setSearch} resultCount={filteredContacts.length} />
                    <CategoryFilter categories={categories} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} /></>}
                  {page === "groups" && <div className="group-chips">{["All", ...categories].map((category) =>
                    <button key={category} className={selectedCategory === category ? "selected" : ""} onClick={() => setSelectedCategory(category)}>{category}</button>)}</div>}
                  <ContactList contacts={visibleContacts} onEdit={setEditingContact} onDelete={deleteContact} onFavorite={toggleFavorite} onNotes={setNotesContact} onBlock={blockContact} />
                </section>
              </div>
            </>
          )}

          {page === "blocked" && <section className="settings-panel">
            <div className="section-heading"><div><span className="eyebrow">{t("privacy")}</span><h2>{t("blocked")}</h2><p>{t("blockedHelp")}</p></div><span className="count-pill">{blockedContacts.length} {t("blocked")}</span></div>
            {blockedContacts.length === 0 ? <div className="empty-state"><h3>{t("noBlocked")}</h3><p>{t("noBlockedHelp")}</p></div> :
              <div className="blocked-list">{blockedContacts.map((contact) => <div className="blocked-row" key={contact.id}>
                <div className="contact-avatar">{(contact.name || "C").split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()}</div>
                <div className="blocked-details"><strong>{contact.name}</strong><span>{contact.phone}</span></div>
                <button className="secondary-btn" onClick={() => unblockContact(contact.id)}>{t("unblock")}</button>
              </div>)}</div>}
          </section>}

          {page === "duplicates" && <DuplicateDetector contacts={contacts} onMerge={mergeContacts} />}
          {page === "analytics" && <Analytics contacts={contacts} />}
          {page === "recycle" && <RecycleBin deletedContacts={deletedContacts} onRestore={restoreContact} onPermanentDelete={permanentDelete} onEmptyBin={emptyBin} />}

          {page === "settings" && <section className="settings-panel">
            <span className="eyebrow">{t("preferences")}</span><h2>{t("appSettings")}</h2>
            <p className="settings-intro">{t("settingsIntro")}</p>
            <div className="setting-row"><div><strong>{t("appearance")}</strong><span>{t("appearanceHelp")}</span></div>
              <button className="secondary-btn" onClick={() => setDarkMode((previous) => !previous)}>{darkMode ? t("light") : t("dark")}</button></div>
            <div className="setting-row theme-setting"><div><strong>{t("colour")}</strong><span>{t("colourHelp")}</span></div><div className="theme-swatches">{[{id:"teal",label:"Teal",color:"#477c76"},{id:"blue",label:"Blue",color:"#5379ad"},{id:"violet",label:"Violet",color:"#7965a8"},{id:"rose",label:"Rose",color:"#b66f82"},{id:"amber",label:"Amber",color:"#aa8550"}].map((theme) => <button key={theme.id} title={theme.label} aria-label={`${theme.label} theme`} className={accentTheme === theme.id ? "theme-swatch selected" : "theme-swatch"} style={{"--swatch":theme.color}} onClick={() => setAccentTheme(theme.id)} />)}</div></div>
            <div className="setting-row"><div><strong>{t("blocked")}</strong><span>{t("blockedHelp")}</span></div><button className="secondary-btn" onClick={() => setPage("blocked")}>{t("manageBlocked")}</button></div>
            <div className="setting-row"><div><strong>{t("language")}</strong><span>{t("languageHelp")}</span></div><select className="language-select" value={language} onChange={(event) => setLanguage(event.target.value)}><option value="en">English</option><option value="hi">हिन्दी</option><option value="bn">বাংলা</option></select></div>
            <div className="storage-note"><strong>{t("storage")}</strong><p>{t("storageHelp")}</p></div>
          </section>}
        </main>
        {notesContact && <Notes contact={notesContact} onSave={saveNotes} onClose={() => setNotesContact(null)} />}
        <footer>SmartContact <span>•</span> {t("footer")}</footer>
      </div>
    </div>
  );
}
export default App;
