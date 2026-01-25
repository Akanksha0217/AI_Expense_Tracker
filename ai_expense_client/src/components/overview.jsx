const Overview = () => {
  return (
    <>
      <h2 className="fw-bold mb-4">Dashboard Overview</h2>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow p-3 text-center">
            <h5>Total Monthly Expense</h5>
            <h3 className="text-danger fw-bold">₹ 12,500</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3 text-center">
            <h5>Savings</h5>
            <h3 className="text-success fw-bold">₹ 4,200</h3>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow p-3 text-center">
            <h5>Highest Category</h5>
            <h3 className="text-primary fw-bold">Food</h3>
          </div>
        </div>
      </div>
    </>
  );
};

export default Overview;
