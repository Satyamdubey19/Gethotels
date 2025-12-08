function BrandHeader({ brandName }) {
  return (
    <section>
      <div >
        <div className="page-header">
          <h1 className="page-title" id="brand-title">
            {`Experience the World of ${brandName || "..."}`}
          </h1>
          <p className="page-subtitle">
            Discover our collection of iconic palaces, luxury resorts, and
            contemporary city hotels.
          </p>
        </div>
      </div>
    </section>
  );
}

export default BrandHeader;
