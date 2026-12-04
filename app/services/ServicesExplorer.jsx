"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowDownAZ,
  ChevronLeft,
  ChevronRight,
  Phone,
  Search,
  SlidersHorizontal,
  ZoomIn,
  X,
} from "lucide-react";
import RequestVisit from "../RequestVisit";
import ExpandableText from "../ExpandableText";

const SERVICE_GROUPS = [
  {
    id: "everyday",
    label: "Preventive & Family Care",
    services: [
      {
        name: "General Dentistry",
        officialTitle: "General / Restorative Dentistry",
        photos: ["/images/services/general-restorative.jpg"],
        desc: "At Talbot Family Dental we are pleased to offer a range of general dentistry services to help you maintain the health of your smile. Whether you require a filling, need a dental implant, or are interested in dentures, Talbot Family Dental is here to perform the services you require.",
      },
      {
        name: "Dental Hygiene (Cleanings)",
        officialTitle: "Dental Hygiene (Cleanings)",
        photos: ["/images/services/dental-hygiene.jpg"],
        desc: "We believe prevention is extremely important when it comes to your overall dental health. Getting regular checkup and cleanings help ensure the overall health of your mouth and prevent painful and expensive dental procedures. The mouth is the gateway to the rest of the body, and therefore important to maintain. We look forward to seeing you for your routine check up appointment.",
      },
      {
        name: "Children's Dentistry",
        officialTitle: "Children's Dentistry",
        photos: ["/images/services/childrens-dentistry.jpg"],
        desc: "At Talbot Family Dental, we offer services to treat your whole family. We know you and your family require convenient and flexible hours to ensure you can get the treatment you desire. It is recommended that a child's first visit be at 1 year old.",
      },
      {
        name: "Night Guards",
        officialTitle: "Day / Night Guards",
        photos: ["/images/services/day-night-guards.jpg"],
        desc: "At Talbot Family Dental, we are always on the lookout for symptoms that can lead to TMJ disorders, such as teeth grinding, clenching or wear. Over time, grinding or clenching can wear away your enamel and can lead to disorders like decay, sensitivity, and even cracks to your teeth and damage to the jaw joints. To prevent the disorders that result from grinding and clenching, we recommend night and or day guards to protect your teeth, mouth and jaw.",
      },
      {
        name: "Sport Guards",
        officialTitle: "Sport Guards",
        photos: ["/images/services/sport-guards.jpg"],
        desc: "Any sport can pose a risk of injury to the mouth and teeth. A sports injury can result in broken teeth or damage to the soft tissues of your mouth such as your tongue and gums. At Talbot Family Dental, we recommend that everyone, both young and old, wear a sports guard when engaging in sporting activities. We make custom sports guards to fit the unique shape of your mouth and teeth.",
      },
    ],
  },
  {
    id: "urgent",
    label: "Emergency & Sedation",
    services: [
      {
        name: "Emergency Dentistry",
        officialTitle: "Emergency Dentistry",
        photos: ["/images/services/emergency-dentistry.jpg"],
        desc: "If you have experienced a dental emergency or have received an injury to the mouth, it is vital to get looked at by a medical professional as soon as possible. We offer same day appointments to help treat your dental emergencies.",
      },
      {
        name: "Sedation Dentistry",
        officialTitle: "Sedation Dentistry",
        photos: ["/images/services/sedation-dentistry.jpg"],
        desc: "Does the thought of visiting the dentist make you nervous? Talbot Family Dental offers sedation options for anxious patients to help make your visit to the dentist less stressful and more relaxing.",
      },
    ],
  },
  {
    id: "restorative",
    label: "Restorative & Replacement",
    services: [
      {
        name: "Crowns",
        officialTitle: "Crowns",
        photos: ["/images/services/crowns.jpg"],
        desc: "A dental crown is a cap that covers a damaged tooth to restore its shape, size, strength, and appearance. Crowns are made of different materials. They are used for various reasons, such as protecting a weak or cracked tooth, covering a large filling or a root canaled tooth, holding a bridge or an implant, or improving the look of a misshapen or discolored tooth.",
      },
      {
        name: "Bridges",
        officialTitle: "Bridges",
        photos: [
          "/images/services/bridges-1.jpg",
          "/images/services/bridges-2.jpg",
        ],
        badge: "Before & After",
        desc: "A dental bridge is utilized to close or ‘bridge’ the gap that is caused by missing teeth. A bridge is permanently cemented to the natural teeth or implants to replace the missing teeth.",
      },
      {
        name: "Dentures",
        officialTitle: "Dentures",
        photos: ["/images/services/dentures.jpg"],
        desc: "Dentures are prosthetic teeth that are moulded to custom fit the shape of your mouth in order to replace the missing teeth of one or both jaws. Dentures can either be replacing a full set of teeth or partial replacement of some missing teeth. Full dentures are used when all the teeth in either the upper or lower jaw need to be replaced. A partial denture is used when just a few teeth are missing.",
      },
      {
        name: "Dental Implants",
        officialTitle: "Metal & Non-Metal Implants",
        photos: [
          "/images/services/implants-1.jpg",
          "/images/services/implants-2.jpg",
        ],
        badge: "Before & After",
        desc: "A dental implant is a permanent replacement for a missing tooth that is surgically placed into your jawbone. Whether you want to permanently replace one or several teeth, dental implants are often the ideal solution. Dental implants are made out of biocompatible titanium (metal) or zirconia (white) that the bone will heal around.",
      },
      {
        name: "Root Canals",
        officialTitle: "Root Canals",
        photos: ["/images/services/root-canals.jpg"],
        desc: "A root canal treatment is a dental procedure to remove inflamed or infected nerve (pulp) tissue from the inside of the tooth which is then carefully cleaned and disinfected, then filled and sealed. Root canal treatments are designed to eliminate bacteria from the infected tooth or teeth in order to prevent reinfection and save the natural tooth from further degradation.",
      },
      {
        name: "Dental Inlays",
        officialTitle: "Inlays & Onlays",
        photos: [
          "/images/services/inlays-onlays-1.jpg",
          "/images/services/inlays-onlays-2.jpg",
        ],
        desc: "Inlays & onlays are both dental procedures that involve an indirect restoration to a tooth that is too damaged to be fixed by normal dental fillings but has not sustained enough damage to require a complete dental crown. Both inlays & onlays are constructed beforehand to fit a specifically sized and shaped cavity and with a material that is made to match the colour of your tooth. Once the inlay or onlay filling has been constructed it will then be permanently cemented to the inside or outside of the tooth.",
      },
      {
        name: "Extractions",
        officialTitle: "Extractions",
        photos: ["/images/services/extractions.jpg"],
        desc: "A tooth extraction involves the removal of a tooth from its socket in the bone. This is required when a tooth has been damaged beyond repair or has an infection that cannot be treated with an alternative treatment.",
      },
    ],
  },
  {
    id: "cosmetic",
    label: "Cosmetic & Invisalign®",
    services: [
      {
        name: "Teeth Whitening",
        officialTitle: "Teeth Whitening",
        photos: ["/images/services/teeth-whitening.jpg"],
        badge: "Before & After",
        desc: "We know that yellow and discolored teeth can negatively impact your self-confidence. Understanding the causes of tooth discoloration can help you stay in the know about what it takes to prevent yellowing and to ensure the longevity of your bright white smile. We offer in office or take-home whitening treatment options.",
      },
      {
        name: "Invisalign®",
        officialTitle: "Invisalign®",
        photos: ["/images/services/invisalign.jpg"],
        badge: "Before & After",
        desc: "With the help of custom aligner trays, each made specifically to fit the size and shape of your teeth, and designed to help you achieve your personal dental goals. Invisalign can adjust, straighten and close small gaps. It also allows you to make the changes you desire in a shorter amount of the time than traditional braces! Depending on the complexity of your case, you could complete your treatment in as little as 6 months. But you will start seeing results in a matter of weeks.",
      },
      {
        name: "Veneers",
        officialTitle: "Veneers",
        photos: ["/images/services/veneers.jpg"],
        desc: "Dental veneers are custom-made 'shells' that fit over the front surface of your tooth. They conceal cracks, chips, stains and other cosmetic imperfections. Veneers are one of the most common cosmetic treatments.",
      },
      {
        name: "DMG Resin Infiltration",
        officialTitle: "Non-invasive DMG Resin Infiltration",
        photos: ["/images/services/dmg-resin.jpg"],
        desc: "Until recently dental professionals have had only two choices to treat early stage cavities - using fluoride to re-strengthen the weakened enamel, or 'wait and see' if it progresses enough to require a filling. DMG Resin Infiltration is a revolutionary new approach to treat early stage cavities. This technology fills and reinforces the weakened tooth structure more effectively than other treatments without drilling or anesthesia and is completely non-invasive.",
      },
    ],
  },
];

const BEFORE_AFTER = [
  {
    src: "/images/services/invisalign.jpg",
    caption: "Invisalign® Clear Aligners",
  },
  {
    src: "/images/services/teeth-whitening.jpg",
    caption: "Teeth Whitening",
  },
  {
    src: "/images/services/implants-1.jpg",
    caption: "Dental Implant Restoration",
  },
  {
    src: "/images/services/bridges-2.jpg",
    caption: "Bridge & Implant Case",
  },
];

function ServiceCard({ item, onZoom }) {
  const [slide, setSlide] = useState(0);
  const swipeStartX = useRef(null);
  const { name, officialTitle, photos, badge, desc } = item;
  const multi = photos.length > 1;

  return (
    <article className="service-card-upgraded">
      <div
        className="service-photo"
        style={{ "--slide": slide }}
        onPointerDown={(event) => {
          swipeStartX.current = event.clientX;
        }}
        onPointerUp={(event) => {
          if (swipeStartX.current == null) return;
          const dx = event.clientX - swipeStartX.current;
          swipeStartX.current = null;
          if (multi && Math.abs(dx) > 40) {
            setSlide((current) =>
              dx < 0
                ? (current + 1) % photos.length
                : (current + photos.length - 1) % photos.length,
            );
          }
        }}
        onPointerCancel={() => {
          swipeStartX.current = null;
        }}
      >
        <div className="service-photo-track">
          {photos.map((src, idx) => (
            <div className="service-photo-slide" key={src + idx}>
              <Image
                src={src}
                alt={officialTitle}
                fill
                sizes="(max-width:700px) 92px, 28vw"
              />
            </div>
          ))}
        </div>
        {badge && <span className="service-photo-badge">{badge}</span>}
        <button
          type="button"
          className="service-zoom-btn"
          aria-label={`Zoom photo for ${officialTitle}`}
          onClick={() => onZoom({ src: photos[slide], title: officialTitle })}
        >
          <ZoomIn size={15} aria-hidden="true" />
        </button>
        {multi && (
          <div className="service-photo-nav">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() =>
                setSlide((prev) => (prev + photos.length - 1) % photos.length)
              }
            >
              <ChevronLeft size={14} />
            </button>
            <span>
              {slide + 1}/{photos.length}
            </span>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => setSlide((prev) => (prev + 1) % photos.length)}
            >
              <ChevronRight size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="service-card-body">
        <h3>{officialTitle}</h3>
        <ExpandableText text={desc} lines={3} threshold={155} />

        {name === "Emergency Dentistry" ? (
          <a className="visit-link" href="tel:+15196730279">
            <Phone size={15} aria-hidden="true" />
            Call 519-673-0279
          </a>
        ) : (
          <RequestVisit compact visit={name}>
            Book {name}
          </RequestVisit>
        )}
      </div>
    </article>
  );
}

export default function ServicesExplorer() {
  const [query, setQuery] = useState("");
  const [zoomed, setZoomed] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [sortOrder, setSortOrder] = useState("recommended");
  const [mobilePanel, setMobilePanel] = useState(null);
  const [desktopSearchOpen, setDesktopSearchOpen] = useState(false);
  const previewClose = useRef(null);
  const mobileSearchInput = useRef(null);
  const mobilePanelRef = useRef(null);
  const mobilePanelOpener = useRef(null);
  useEffect(() => {
    if (!zoomed || !window.matchMedia("(width < 1024px)").matches) return;
    const opener = document.activeElement;
    previewClose.current?.focus();
    function handleKey(event) {
      if (event.key === "Escape") setZoomed(null);
      if (event.key === "Tab") {
        event.preventDefault();
        previewClose.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("keydown", handleKey);
      opener?.focus({ preventScroll: true });
    };
  }, [zoomed]);
  const q = query.trim().toLowerCase();

  const filteredGroups = SERVICE_GROUPS.map((g) => ({
    ...g,
    services: g.services
      .filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.officialTitle.toLowerCase().includes(q) ||
          s.desc.toLowerCase().includes(q),
      )
      .sort((a, b) =>
        sortOrder === "alphabetical"
          ? a.officialTitle.localeCompare(b.officialTitle)
          : 0,
      ),
  })).filter(
    (g) =>
      (selectedGroup === "all" || g.id === selectedGroup) &&
      g.services.length > 0,
  );
  const matchingServices = SERVICE_GROUPS.flatMap((group) => group.services)
    .filter(
      (service) =>
        q &&
        (service.name.toLowerCase().includes(q) ||
          service.officialTitle.toLowerCase().includes(q) ||
          service.desc.toLowerCase().includes(q)),
    )
    .slice(0, 6);

  function openMobilePanel(panel, opener) {
    mobilePanelOpener.current = opener;
    setMobilePanel(panel);
  }

  function closeMobilePanel() {
    setMobilePanel(null);
  }

  useEffect(() => {
    if (!mobilePanel) {
      if (mobilePanelOpener.current) {
        mobilePanelOpener.current.focus({ preventScroll: true });
        mobilePanelOpener.current = null;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    (mobilePanel === "search"
      ? mobileSearchInput.current
      : mobilePanelRef.current?.querySelector("button"))?.focus();

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        closeMobilePanel();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = mobilePanelRef.current?.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), [href], [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobilePanel]);

  return (
    <>
      <div className="mobile-services-toolbar" aria-label="Service controls">
        <button
          type="button"
          className="mobile-services-control"
          aria-label={`Sort services: ${sortOrder === "alphabetical" ? "A to Z" : "Recommended"}`}
          onClick={(event) =>
            openMobilePanel("sort", event.currentTarget)
          }
        >
          <ArrowDownAZ size={18} aria-hidden="true" />
          <span>Sort</span>
        </button>
        <button
          type="button"
          className="mobile-services-control"
          aria-label={`Filter services${selectedGroup === "all" ? "" : ` by ${SERVICE_GROUPS.find((group) => group.id === selectedGroup)?.label}`}`}
          onClick={(event) =>
            openMobilePanel("filter", event.currentTarget)
          }
        >
          <SlidersHorizontal size={17} aria-hidden="true" />
          <span>Filter</span>
          {selectedGroup !== "all" && <span className="mobile-filter-dot" />}
        </button>
        <button
          type="button"
          className="mobile-services-search-trigger"
          aria-label="Search services"
          onClick={(event) =>
            openMobilePanel("search", event.currentTarget)
          }
        >
          <Search size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="wrap guide-layout">
        <nav className="guide-index guide-index-card" aria-label="Service groups">
          <div className="desktop-service-search">
            <label className="services-search">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedGroup("all");
                  setDesktopSearchOpen(true);
                }}
                onFocus={() => setDesktopSearchOpen(true)}
                onBlur={() =>
                  setTimeout(() => setDesktopSearchOpen(false), 120)
                }
                onKeyDown={(event) => {
                  if (event.key === "Escape") setDesktopSearchOpen(false);
                }}
                placeholder="Search services..."
                aria-label="Search dental services"
                aria-expanded={desktopSearchOpen}
                aria-controls="desktop-service-suggestions"
              />
            </label>
            <div
              className="desktop-service-suggestions"
              id="desktop-service-suggestions"
              hidden={!desktopSearchOpen}
            >
                {q ? (
                  <>
                    <h3>Matching services</h3>
                    {matchingServices.length ? (
                      <ul>
                        {matchingServices.map((service) => (
                          <li key={service.officialTitle}>
                            <button
                              type="button"
                              onMouseDown={(event) => event.preventDefault()}
                              onClick={() => {
                                setQuery(service.name);
                                setSelectedGroup("all");
                                setDesktopSearchOpen(false);
                              }}
                            >
                              <Search size={15} aria-hidden="true" />
                              <span>{service.name}</span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p>No matching services found.</p>
                    )}
                  </>
                ) : (
                  <>
                    <h3>Popular categories</h3>
                    <ul>
                      {SERVICE_GROUPS.map((group) => (
                        <li key={group.id}>
                          <button
                            type="button"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => {
                              setQuery("");
                              setSelectedGroup(group.id);
                              setDesktopSearchOpen(false);
                            }}
                          >
                            {group.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                    <h3>Popular services</h3>
                    <ul>
                      {["General Dentistry", "Teeth Whitening", "Invisalign®", "Emergency Dentistry"].map((service) => (
                        <li key={service}>
                          <button
                            type="button"
                            onMouseDown={(event) => event.preventDefault()}
                            onClick={() => {
                              setQuery(service);
                              setSelectedGroup("all");
                              setDesktopSearchOpen(false);
                            }}
                          >
                            <Search size={15} aria-hidden="true" />
                            <span>{service}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
            </div>
          </div>
          <h2>Browse services</h2>
          {SERVICE_GROUPS.map(({ label, id }) => (
            <a href={"#" + id} key={id}>
              {label}
            </a>
          ))}
          <a href="#results">Before &amp; After</a>
        </nav>

        <div>
          {filteredGroups.map(({ label, id, services }) => (
            <section className="guide-section" key={id} id={id}>
              <h2>{label}</h2>
              <div className="service-list">
                {services.map((item) => (
                  <ServiceCard
                    key={item.officialTitle}
                    item={item}
                    onZoom={setZoomed}
                  />
                ))}
              </div>
            </section>
          ))}

          {!filteredGroups.length && (
            <div className="services-empty">
              <p>No services matched “{query}”.</p>
              <button
                type="button"
                className="secondary"
                onClick={() => {
                  setQuery("");
                  setSelectedGroup("all");
                }}
              >
                Show all 18 services
              </button>
            </div>
          )}

          <section className="guide-section" id="results">
            <h2>Before &amp; After Results</h2>
            <div className="photo-grid">
              {BEFORE_AFTER.map(({ src, caption }) => (
                <button
                  type="button"
                  className="grid-photo zoomable-grid-photo"
                  key={caption}
                  onClick={() => setZoomed({ src, title: caption })}
                >
                  <Image
                    src={src}
                    alt={caption}
                    fill
                    sizes="(max-width:700px) 48vw, 35vw"
                  />
                  <span className="grid-photo-caption">
                    <span>{caption}</span>
                    <ZoomIn size={15} aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {mobilePanel === "search" && (
        <div
          className="mobile-services-search-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Search services"
          ref={mobilePanelRef}
        >
          <div className="mobile-services-search-header">
            <label className="mobile-services-search-field">
              <Search size={20} aria-hidden="true" />
              <input
                ref={mobileSearchInput}
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSelectedGroup("all");
                }}
                placeholder="Search services..."
                aria-label="Search dental services"
              />
            </label>
            <button type="button" onClick={closeMobilePanel}>
              Cancel
            </button>
          </div>

          {q ? (
            <section className="mobile-services-suggestions">
              <h2>Matching services</h2>
              {matchingServices.length ? (
                <ul>
                  {matchingServices.map((service) => (
                    <li key={service.officialTitle}>
                      <button
                        type="button"
                        onClick={() => {
                          setQuery(service.name);
                          setSelectedGroup("all");
                          closeMobilePanel();
                        }}
                      >
                        <Search size={16} aria-hidden="true" />
                        <span>{service.name}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p>No matching services. Try a different search.</p>
              )}
            </section>
          ) : (
            <section className="mobile-services-suggestions">
              <h2>Popular categories</h2>
              <div className="mobile-services-suggestion-chips">
                {SERVICE_GROUPS.map((group) => (
                  <button
                    type="button"
                    key={group.id}
                    onClick={() => {
                      setQuery("");
                      setSelectedGroup(group.id);
                      closeMobilePanel();
                    }}
                  >
                    {group.label}
                  </button>
                ))}
              </div>
              <h2>Popular services</h2>
              <div className="mobile-services-suggestion-chips">
                {["General Dentistry", "Teeth Whitening", "Invisalign®", "Emergency Dentistry"].map((service) => (
                  <button
                    type="button"
                    key={service}
                    onClick={() => {
                      setSelectedGroup("all");
                      setQuery(service);
                      closeMobilePanel();
                    }}
                  >
                    {service}
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      )}

      {(mobilePanel === "filter" || mobilePanel === "sort") && (
        <div
          className="mobile-services-sheet-backdrop"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeMobilePanel();
          }}
        >
          <section
            className="mobile-services-sheet"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-services-sheet-title"
            ref={mobilePanelRef}
          >
            <header className="mobile-services-sheet-header">
              <h2 id="mobile-services-sheet-title">
                {mobilePanel === "filter" ? "Filter by category" : "Sort services"}
              </h2>
              <button
                type="button"
                aria-label="Close"
                onClick={closeMobilePanel}
              >
                <X size={21} aria-hidden="true" />
              </button>
            </header>
            <div className="mobile-services-sheet-options">
              {mobilePanel === "filter" ? (
                <>
                  <button
                    type="button"
                    aria-pressed={selectedGroup === "all"}
                    onClick={() => {
                      setSelectedGroup("all");
                      closeMobilePanel();
                    }}
                  >
                    <span>All services</span>
                    <span className="mobile-services-radio" aria-hidden="true" />
                  </button>
                  {SERVICE_GROUPS.map((group) => (
                    <button
                      type="button"
                      key={group.id}
                      aria-pressed={selectedGroup === group.id}
                      onClick={() => {
                        setSelectedGroup(group.id);
                        closeMobilePanel();
                      }}
                    >
                      <span>{group.label}</span>
                      <span className="mobile-services-radio" aria-hidden="true" />
                    </button>
                  ))}
                </>
              ) : (
                [
                  ["recommended", "Recommended"],
                  ["alphabetical", "A to Z"],
                ].map(([value, label]) => (
                  <button
                    type="button"
                    key={value}
                    aria-pressed={sortOrder === value}
                    onClick={() => {
                      setSortOrder(value);
                      closeMobilePanel();
                    }}
                  >
                    <span>{label}</span>
                    <span className="mobile-services-radio" aria-hidden="true" />
                  </button>
                ))
              )}
            </div>
          </section>
        </div>
      )}

      {zoomed && (
        <div
          className="photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title}
          onClick={() => setZoomed(null)}
        >
          <div
            className="photo-lightbox-inner"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="photo-lightbox-top">
              <strong>{zoomed.title}</strong>
              <button
                type="button"
                aria-label="Close photo preview"
                ref={previewClose}
                onClick={() => setZoomed(null)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="photo-lightbox-frame">
              <Image
                src={zoomed.src}
                alt={zoomed.title}
                fill
                sizes="90vw"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
