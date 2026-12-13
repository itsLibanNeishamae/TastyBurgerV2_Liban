import { useEffect, useState } from "react";

const burgerImages = {
  1: "https://imageproxy.wolt.com/assets/6732083c63ae2357e7f7c1f9",
  2: "https://tb-static.uber.com/prod/image-proc/processed_images/94de99cf8196e633fd827b0f7efdedf6/4bee0baf259f2b3c95aacdebea87e950.jpeg",
  3: "https://tb-static.uber.com/prod/image-proc/processed_images/59edee2673169c702b48a9dedc6c4f3e/70aa2a4db7f990373ca9c376323e3dea.jpeg",
  4: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1d/71/8a/1b/craft-burger-range.jpg?h=-1&s=1&w=1200",
  5: "https://image-tc.galaxy.tf/wijpeg-2sm2p4553kk7dwuni5t8tzb8n/v0995-vil-p-g-menu-2025-web-assets-1200-x-600-1.jpg",
  6: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0pNA82bhXK1cheE_qe0LZOol6I2kvAALfu7Xv8D-0Ow&s=10",
  7: "https://rs-menus-api.roocdn.com/images/36952daf-4a90-40ca-960a-85fed4ed7af3/image.jpeg",
  8: "https://tb-static.uber.com/prod/image-proc/processed_images/832dbd41fda758a5bce3192c947d71eb/8681e511c0910e0052cb155c50f01f89.jpeg",
};

function formatPrice(price) {
  return `₱${Number(price).toLocaleString("en-PH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function Menu({ burgers = [], onAddToCart }) {
  const [selectedBurger, setSelectedBurger] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const openDetails = (burger) => {
    setSelectedBurger(burger);
    setQuantity(1);
  };

  const closeDetails = () => {
    setSelectedBurger(null);
    setQuantity(1);
  };

  useEffect(() => {
    if (!selectedBurger) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeDetails();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedBurger]);

  const handleAddToCart = () => {
    if (!selectedBurger || !onAddToCart) return;

    for (let i = 0; i < quantity; i += 1) {
      onAddToCart(selectedBurger);
    }

    closeDetails();
  };

  return (
    <section className="content-section">
      <div className="section-heading">
        <p className="eyebrow">FRESH FROM OUR KITCHEN</p>
        <h1>Our Burger Menu</h1>
        <p className="section-intro">
          Find your next favorite burger. Choose one and add it to your cart.
        </p>
      </div>

      <div className="burger-grid">
        {burgers.map((burger) => (
          <article
            className="burger-card"
            key={burger.id}
            role="button"
            tabIndex={0}
            aria-label={`View details for ${burger.name}`}
            onClick={() => openDetails(burger)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openDetails(burger);
              }
            }}
          >
            <div className="burger-art">
              {burger.tag && <span className="burger-tag">{burger.tag}</span>}

              <img
                className="burger-photo"
                src={burgerImages[burger.id]}
                alt={burger.name}
                loading="lazy"
              />
            </div>

            <div className="burger-info">
              <h2>{burger.name}</h2>
              <p>{burger.description}</p>

              <div className="burger-card-bottom">
                <strong className="burger-price">
                  {formatPrice(burger.price)}
                </strong>

                <button
                  className="add-button"
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    onAddToCart?.(burger);
                  }}
                >
                  + Add
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {selectedBurger && (
        <div
          className="burger-modal-backdrop"
          onClick={closeDetails}
          role="presentation"
        >
          <section
            className="burger-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="burger-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="burger-modal-close"
              type="button"
              onClick={closeDetails}
              aria-label="Close burger details"
            >
              ×
            </button>

            <div className="burger-modal-image-wrap">
              <img
                className="burger-modal-image"
                src={burgerImages[selectedBurger.id]}
                alt={selectedBurger.name}
              />
            </div>

            <div className="burger-modal-content">
              {selectedBurger.tag && (
                <span className="burger-modal-tag">
                  {selectedBurger.tag}
                </span>
              )}

              <h2 id="burger-modal-title">{selectedBurger.name}</h2>

              <p className="burger-modal-description">
                {selectedBurger.description}
              </p>

              <div className="burger-modal-price">
                {formatPrice(selectedBurger.price)}
              </div>

              <div className="burger-modal-actions">
                <div className="quantity-control" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((current) => Math.max(1, current - 1))
                    }
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <span>{quantity}</span>

                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                <button
                  className="burger-modal-add"
                  type="button"
                  onClick={handleAddToCart}
                >
                  Add to Cart ·{" "}
                  {formatPrice(selectedBurger.price * quantity)}
                </button>
              </div>
            </div>
          </section>
        </div>
      )}
    </section>
  );
}

export default Menu;