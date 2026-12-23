// Gray shapes that look like a post while the data is loading
const Loading = () => {
  return (
    <div className="card card-body placeholder-glow" role="status" aria-label="Loading">
      <div className="d-flex align-items-center gap-2 mb-3">
        <span className="placeholder rounded-circle" style={{ width: 44, height: 44 }}></span>
        <span className="placeholder rounded col-4"></span>
      </div>
      <span className="placeholder rounded col-10 mb-2"></span>
      <span className="placeholder rounded col-7"></span>
    </div>
  );
};

export default Loading;
