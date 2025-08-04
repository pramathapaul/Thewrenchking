// src/pages/Reviews.jsx
import './Reviews.css';

function Reviews() {
  const reviews = [
    {
      name: 'Pramatha Paul',
      rating: 5,
      comment: 'Highly professional garage.',
      simage: 'https://lh3.googleusercontent.com/a-/ALV-UjWVxfVQ7s3L8clneOvRtLcnSF-PsACvIouReaW0rki9hgQzwKZj=w72-h72-p-rp-mo-br100',
      rimage: 'https://lh3.googleusercontent.com/geougc-cs/AB3l90CXgytpalsZOwP7KTT0W6mD3WbdlZEg3zhG4TdIfczVD1xUA4Cesk3Yt59vXRXfc6UqzG_2gIg4Z13FbT2cakYYl-k85buO1OFeIaYCT5Gaa-SVKhYTqkD1uJUbPXVyWTJCbLmSmQ=s3840-w3840-h1906-rw'
    },
    {
      name: 'Subhendu Biswas',
      rating: 5,
      comment: 'Awesome service. Good knowledgeable people to keep your bike perfect.',
      simage: 'https://lh3.googleusercontent.com/a-/ALV-UjVTGt1W9iYvm8G_uoASxsD3ZVNuvk-ysQ0UkoTIlG4f01vYrXQ=w72-h72-p-rp-mo-br100',
      rimage: 'https://lh3.googleusercontent.com/geougc-cs/AB3l90CIx77HvheFHRs-5q0H6ahy_eBlF6MykHJEc1sIPp9p9asBWEEcas6FLi6XeLQpt15fc5pVgDhV-NZBAqPvOpNQ-xUPGHApeDfSAunDYEnYn9vLFYr4F0YoihyIeCScqCAajL9j=s3840-w3840-h1906-rw'
    },
    {
      name: 'Joydeep Sen',
      rating: 5,
      comment: 'Awesome job done by Wrench King. The most important thing is the behaviour of the staffs, they are too good. Your problem will be solved for sure. All parts are available ,if not they will arrange for you anyhow. And talking about my bike, its now a new bike R15,Highly recommend...carry on guys 🔥🔥🔥🔥',
      simage: 'https://lh3.googleusercontent.com/a-/ALV-UjW7AgeOkYq0kCDf6NqjgIdNqIF5TianPdkvKrWWL-nrXHJf3_uZ6Q=w72-h72-p-rp-mo-ba2-br100',
    },
    {
      name: 'Sunny Roy',
      rating: 5,
      comment: 'A very good bike servicing garage in Barasat…. Experienced Mechanics… with good behaviour….',
      simage: 'https://lh3.googleusercontent.com/a-/ALV-UjUG97dEi0RRSUYzq04Kq5ZlvbXMkjADab5QR0o7oIBJ_BFRID0=w72-h72-p-rp-mo-br100',
      rimage: 'https://lh3.googleusercontent.com/geougc-cs/AB3l90B1grD5PvaX0OvafYUqNtgSSF2z6jTU3JgsDaDLpeCj7OdPO345mdB67vxWMaX-QVRam-_1B69J2L_EehQFSPdl1xX4AtHDdim6JCP9DH1DQtWoZhVFdcQvhWTnMYQocDJVYYP6=s125-p-k-rw',
    },
  ];

  return (
    <div className="reviews-page">
      {/* 🔰 Banner */}
      <div className="reviews-banner text-white d-flex align-items-center justify-content-center">
        <h1 className="fw-bold display-5">Customer Reviews</h1>
      </div>

      {/* 🗣 Reviews Section */}
      <div className="container my-5">
        <div className="row">
          {reviews.map((review, index) => (
            <div className="col-md-6 col-lg-4 mb-4" key={index}>
              <div className="card shadow-sm h-100 border-0 p-3">
                <div className="d-flex align-items-center mb-3">
                  <img
                    src={review.simage}
                    alt={review.name}
                    className="rounded-circle me-3"
                    width="50"
                    height="50"
                  />
                  <div>
                    <h6 className="mb-0">{review.name}</h6>
                    <div className="text-warning small">
                      {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                  </div>
                </div>
                <p className="text-muted mb-2">“{review.comment}”</p>

                {/* ✅ Conditionally render review image */}
                {review.rimage && (
                  <img
                    src={review.rimage}
                    alt={`Review by ${review.name}`}
                    className="img-fluid rounded"
                  />
                )}
              </div>
            </div>
          ))}
        </div>

        <p className="text-center mt-4 text-muted">And 30+ more happy customers…</p>
      </div>
    </div>
  );
}

export default Reviews;
