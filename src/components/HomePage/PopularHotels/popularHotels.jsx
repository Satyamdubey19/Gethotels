import React, { useEffect, useState, useCallback } from "react";
import "./popularHotels.css";
import Card from "../../Cards/Card";
import CardImage from "../../Cards/CardImage";
import HotelCardContent from "../../Cards/CardContent";

const PopularHotels = ({ destination, apiCountDefault = 9, city }) => {
  const { heading = "Popular Hotels", hotels: staticHotels = [] } =
    destination || {};
  const [hotels, setHotels] = useState(staticHotels || []);
  const [count, setCount] = useState(apiCountDefault);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const normalId = (h) =>
    h._id ?? h.Id ?? h.id ?? h.id?.toString() ?? JSON.stringify(h).slice(0, 8);

  const fetchRandom = useCallback(
    async (n = apiCountDefault) => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({ count: n });
        if (city) params.set("city", city);

        const resp = await fetch(`/api/hotel/random?${params.toString()}`, {
          headers: { Accept: "application/json" },
        });

        if (!resp.ok) {
          const text = await resp.text();
          throw new Error(`API ${resp.status} ${resp.statusText} - ${text}`);
        }

        const data = await resp.json();

        const arr = Array.isArray(data) ? data : data?.hotels ?? [data];

        const mapped = arr.map((h) => ({
          id: normalId(h),
          href: `/detail/${encodeURIComponent(normalId(h))}`,
          imgSrc:
            h.image ??
            (h.galleryImages && h.galleryImages[0]) ??
            h.imgSrc ??
            "/assets/img/default-hotel.jpg",
          alt: h.name ?? h.Name ?? h.title ?? "Hotel",
          name: h.name ?? h.Name ?? "",
          location: h.location ?? h.Location ?? h.city ?? "",
          description: (h.description ?? h.Description ?? "").slice(0, 180),
          rating: {
            value: Math.round(
              h.reviewRating ?? h.reviewRating ?? h.rating?.value ?? 0
            ),
            max: 5,
          },
          price: {
            currency: "INR",
            symbol: "₹",
            amount: h.currentPrice ?? h.CurrentPrice ?? h.price?.amount ?? "",
          },
          raw: h,
        }));

        setHotels(mapped);
      } catch (err) {
        console.error("Failed to fetch random hotels", err);
        setError(err.message || "Failed to load hotels from API");
      } finally {
        setLoading(false);
      }
    },
    [apiCountDefault, city]
  );

  useEffect(() => {
    fetchRandom(count);
  }, []);

  const handleLoadMore = () => {
    const next = count + apiCountDefault;
    setCount(next);
    fetchRandom(next);
  };

  return (
    <section>
      <div className="body-container">
        <div className="destination-container content-wrapper ">
          <h1 id="popular-hotels">
            <i className="fa-solid fa-hotel"></i> {heading}
          </h1>

          {loading && <div className="loading">Loading hotels…</div>}
          {error && (
            <div className="error">
              Could not load hotels from server. Showing static list (if
              available).
              <br />
              <small>{error}</small>
            </div>
          )}

          <div className="destination-list" id="popular-hotel-container">
            {hotels && hotels.length > 0 ? (
              hotels.map((hotel) => (
                <Card key={hotel.id} href={hotel.href}>
                  <CardImage src={hotel.imgSrc} alt={hotel.alt || hotel.name} />
                  <HotelCardContent
                    name={hotel.name}
                    location={hotel.location}
                    description={hotel.description}
                    rating={hotel.rating}
                    price={{
                      currency: hotel.price?.currency ?? "INR",
                      symbol: hotel.price?.symbol ?? "₹",
                      amount: hotel.price?.amount ?? hotel.price?.amount ?? "",
                    }}
                  />
                </Card>
              ))
            ) : staticHotels && staticHotels.length > 0 ? (
              staticHotels.map((hotel) => (
                <Card key={hotel.id} href={hotel.href}>
                  <CardImage src={hotel.imgSrc} alt={hotel.alt || hotel.name} />
                  <HotelCardContent
                    name={hotel.name}
                    location={hotel.location}
                    description={hotel.description}
                    rating={hotel.rating}
                    price={hotel.price}
                  />
                </Card>
              ))
            ) : (
              <div className="no-hotels">No hotels available right now.</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularHotels;
