import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export function Contact() {

    const form = useRef();
    const [status, setStatus] = useState(null);

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            "service_aqx7qqr",
            "template_3s7f7p8",
            form.current,
            "PcECLNub9i6f-nDcU"
        )
            .then(() => {
                setStatus("success");

                setTimeout(() => {
                    setStatus(null);
                }, 4000);
            })
            .catch(() => {
                setStatus("error");

                setTimeout(() => {
                    setStatus(null);
                }, 4000);
            });

        e.target.reset();
    };

    return (
        <section className="section contact-wrap">

            {/* ================= REVIEWS ================= */}
            <div className="reviews">
                <h2>Customer Reviews</h2>

                <div className="review">
                    <p className="review-text">
                        “Website clean hai aur products bilkul genuine mile.”
                    </p>
                    <div className="review-footer">
                        <strong>Rahul</strong>
                        <span className="stars">★★★★★</span>
                    </div>
                </div>

                <hr />

                <div className="review">
                    <p className="review-text">
                        “Delivery fast thi aur support bhi kaafi helpful.”
                    </p>
                    <div className="review-footer">
                        <strong>Amit</strong>
                        <span className="stars">★★★★★</span>
                    </div>
                </div>

                <hr />

                <div className="review">
                    <p className="review-text">
                        “Shopping experience smooth aur trustworthy laga.”
                    </p>
                    <div className="review-footer">
                        <strong>Neha</strong>
                        <span className="stars">★★★★★</span>
                    </div>
                </div>
            </div>

            {/* ================= CONTACT FORM ================= */}
            <div className="contact-form">
                <h2>Contact Us</h2>

                <form ref={form} onSubmit={sendEmail}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        required
                    />

                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="Message"
                        required
                    ></textarea>

                    <input
                        type="hidden"
                        name="time"
                        value={new Date().toLocaleString()}
                    />

                    <button
                        type="submit"
                        className="btn-main"
                        style={{ marginTop: "15px" }}
                    >
                        Send Message
                    </button>

                </form>

                {/* ================= POPUP ================= */}
                {status === "success" && (
                    <div className="toast success">
                        Email sent to Tanvir ✅
                    </div>
                )}

                {status === "error" && (
                    <div className="toast error">
                        Something went wrong ❌
                    </div>
                )}

            </div>

        </section>
    );
}