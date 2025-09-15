import "./Make.css";

export const Make = () => {
  return (
    <section>
      <div className="container">
        <div className="make-desc">
          <h1>Make sure your spending counts</h1>
          <p className="make-p">
            Ensure your spending aligns with your priorities and goals, so every
            dollar adds value. Thoughtful spending reduces waste, increases
            satisfaction, and strengthens your financial control.
          </p>
        </div>
        <div className="make-grid">
          <div className="make-grid-item item-1"></div>
          <div className="make-grid-item item-2">
            <div className="item-desc">
              <h2 className="item-desc-h2">Set aside 35% of your income.</h2>
              <p className="make-p">
                Save 35% of your income to build financial security and develop
                strong money habits for future needs and opportunities.
              </p>
            </div>
          </div>
          <div className="make-grid-item item-3">
            <div className="item-desc">
              <h2 className="item-desc-h2">Value-Driven Spending</h2>
              <p className="make-p">
                Focus your spending on what truly aligns with your priorities
                and long-term goals.
              </p>
            </div>
          </div>
          <div className="make-grid-item item-4">
            <div className="item-desc">
              <h2 className="item-desc-h2">Financial Control</h2>
              <p className="make-p">
                Thoughtful spending helps reduce waste and strengthens control over your financial future.
              </p>
            </div>
          </div>
          <div className="make-grid-item item-5"></div>
        </div>
      </div>
    </section>
  );
};
