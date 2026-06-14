import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {increaseQty,decreaseQty,removeItem,clearCart} from "./cartSlice";
import {applyCoupon,resetCoupon} from "./couponSlice";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import { coupons } from "./coupons";
import "./Cart.css";
import Swal from "sweetalert2";
import { addOrder } from "./orderSlice";
import QRCode from "react-qr-code";
import emailjs from "@emailjs/browser";

function Cart() {

  const items = useSelector(state => state.cart.items);

  const isLoggedIn=useSelector(state=>state.auth.isLoggedIn);
  const { code, discount: couponDiscount, applied, message } =useSelector(state => state.couponDetails);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [discount, setDiscount] = useState(0);
  const [cupon, setCupon] = useState("");
  const [email, setEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [cardDetails, setCardDetails] = useState({
            number: "",
            cvv: "",
            expiry: "",
            otp: ""
        });
  const [otpSent, setOtpSent] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);

  const grandTotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const discountAmount = (grandTotal * discount) / 100;
  const afterDiscount = grandTotal - discountAmount;
  const couponDiscountAmount = (afterDiscount * couponDiscount) / 100;
  const finalAmountAfterCoupon = afterDiscount - couponDiscountAmount;
  const taxAmount = (finalAmountAfterCoupon * 18) / 100;
  const netPay = finalAmountAfterCoupon + taxAmount;

  const handleCardSubmit = () => {
    if (!cardDetails.number || !cardDetails.cvv || !cardDetails.expiry) {
      Swal.fire({ icon: "warning", title: "Enter all card details" });
      return;
    }
    setOtpSent(true);
    Swal.fire({ icon: "info", title: "OTP sent to card holder" });
  };

  const handleOtpSubmit = () => {
    if (!cardDetails.otp) {
      Swal.fire({ icon: "warning", title: "Enter OTP" });
      return;
    }
    setPaymentDone(true);
    Swal.fire({ icon: "success", title: "Payment Successful" });
  };

  const templateParams={
    order_id:"ORDER123",
    orders:items.map(item=>({
      name:item.name,
      price:(item.price*item.quantity).toFixed(2),
      units:item.quantity
    })),
    cost:{
      shipping:50,
      tax:taxAmount.toFixed(2),
      total:netPay.toFixed(2)
    },
    email:email
  };

  const handlePlaceOrder=()=>{
    if(!isLoggedIn){
        setDiscount(0);
        setCupon("");
        setEmail("");
        setPaymentMethod("");
        dispatch(resetCoupon());
        setCardDetails({
            number:"",
            cvv:"",
            expiry:"",
            otp:""
        });
        setOtpSent(false);
        setPaymentDone(false);
        navigate("/login");
        return;
    }

    if(
      email.trim()===""||
      paymentMethod===""
    ){
      Swal.fire({
        icon:"warning",
        title:"Enter Email & Select Payment"
      });
      return;
    }

    dispatch(
      addOrder({
        items:items,
        total:netPay,
        payment:paymentMethod,
        date:new Date().toLocaleString()
      })
    );

    Swal.fire({
        title:"🎉 Order Placed Successfully!",
        text:"Your delicious food is on the way 🚚",
        icon:"success",
        showConfirmButton:false,
        timer:2500
    });

    emailjs.send(
      "service_lh5e93d",
      "template_su6dtgm",
      templateParams,
      "nqwOBEyDdn0Ns_LSV"
    )
    .then(()=>{
        Swal.fire({
          icon:"success",
          title:"📧 Order bill sent to customer email"
        });
        dispatch(clearCart());
        navigate("/orders");
    })
    .catch((error)=>{
        console.log(error);
        Swal.fire({
          icon:"error",
          title:"Email sending failed"
        });
    });
  };

  return (
    <div className="cart-page-wrapper">
      <div className="cart-layout-grid">
        
        {/* ===== LEFT COLUMN ===== */}
        <div className="cart-left-col">
          
          <div className="cart-header-box">
            <div className="cart-header-title">
              <i className="fas fa-shopping-cart"></i>
              <div>
                <h1 className="cart-title-text">Your Cart</h1>
                <p className="cart-subtitle">Review your items and proceed to checkout</p>
              </div>
            </div>
            
            {items.length > 0 && (
              <button
                className="clear-btn"
                onClick={() => {
                  Swal.fire({
                    icon: "warning",
                    title: "Clear Cart?",
                    text: "All items removed",
                    showCancelButton: true
                  }).then((result) => {
                    if (result.isConfirmed) {
                      dispatch(clearCart());
                      dispatch(resetCoupon());
                    }
                  });
                }}
              >
                <i className="far fa-trash-alt"></i> Clear Cart
              </button>
            )}
          </div>

          {items.length === 0 ? (
            <div className="empty-cart">
              <h2>😔 Cart is Empty 😔</h2>
              <p>Add delicious food items</p>
              <button className="shop-btn" onClick={() => navigate("/veg")}>
                🍔 Start Shopping
              </button>
            </div>
          ) : (
            <>
              {/* CART ITEMS LIST */}
              <div className="cart-items-list">
                {items.map((item) => (
                  <div key={item.id} className="cart-card">
                    <div className="cart-card-info">
                      <img src={item.imageurl} alt={item.name} className="cart-image" />
                      <div className="cart-item-details">
                        <h3>{item.name}</h3>
                        <p className="cart-item-desc">{item.description}</p>
                        <div className="cart-item-price-calc">
                          ₹{item.price} × {item.quantity} = <span>₹{item.price * item.quantity}</span>
                        </div>
                        <div className="qty-box">
                          <button
                            className="minus-btn"
                            onClick={() => dispatch(decreaseQty(item.id))}
                          >−</button>
                          <span className="qty-val">{item.quantity}</span>
                          <button
                            className="plus-btn"
                            onClick={() => dispatch(increaseQty(item.id))}
                          >+</button>
                        </div>
                      </div>
                    </div>
                    <button
                      className="remove-btn"
                      onClick={() => {
                        dispatch(removeItem(item.id));
                        Swal.fire({ icon: "success", title: `${item.name} Removed` });
                      }}
                    >
                      <i className="far fa-trash-alt"></i> Remove
                    </button>
                  </div>
                ))}
              </div>

              {/* TRUST BADGES ROW */}
              <div className="trust-badges-row">
                <div className="trust-badge">
                  <div className="trust-icon green"><i className="fas fa-leaf"></i></div>
                  <div className="trust-text">
                    <h4>100% Pure Veg</h4>
                    <p>Only pure vegetarian food</p>
                  </div>
                </div>
                <div className="trust-badge">
                  <div className="trust-icon orange"><i className="fas fa-seedling"></i></div>
                  <div className="trust-text">
                    <h4>Fresh Ingredients</h4>
                    <p>Sourced daily for you</p>
                  </div>
                </div>
                <div className="trust-badge">
                  <div className="trust-icon green"><i className="fas fa-shield-alt"></i></div>
                  <div className="trust-text">
                    <h4>Hygienic & Safe</h4>
                    <p>Best hygiene standards</p>
                  </div>
                </div>
                <div className="trust-badge">
                  <div className="trust-icon blue"><i className="fas fa-truck"></i></div>
                  <div className="trust-text">
                    <h4>Fast Delivery</h4>
                    <p>On time, every time</p>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>

        {/* ===== RIGHT COLUMN (ORDER SUMMARY) ===== */}
        {items.length > 0 && (
          <div className="order-summary-card">
            <h2 className="summary-header"><i className="fas fa-file-invoice-dollar"></i> Order Summary</h2>
            
            <h3 className="section-title"><i className="fas fa-money-bill-wave"></i> Bill Details</h3>
            <div className="bill-details-box">
              <div className="bill-row">
                <span>Total Amount</span>
                <strong>₹{grandTotal.toFixed(2)}</strong>
              </div>
              <div className="bill-row discount">
                <span>Discount</span>
                <strong>-₹{discountAmount.toFixed(2)}</strong>
              </div>
              <div className="bill-row">
                <span>After Discount</span>
                <strong>₹{afterDiscount.toFixed(2)}</strong>
              </div>
              {applied && (
                <>
                  <div className="bill-row discount">
                    <span>Coupon ({code})</span>
                    <strong>-₹{couponDiscountAmount.toFixed(2)}</strong>
                  </div>
                </>
              )}
              <div className="bill-row">
                <span>GST (18%)</span>
                <strong>+₹{taxAmount.toFixed(2)}</strong>
              </div>
              
              <div className="net-pay-row">
                <span>Final Net Pay</span>
                <strong>₹{netPay.toFixed(2)}</strong>
              </div>
            </div>

            <hr style={{borderTop: '1px solid #f3f4f6', borderBottom: 'none', margin: '0'}}/>

            <h3 className="section-title"><i className="fas fa-tags"></i> Apply Coupon</h3>
            <div className="coupon-input-group">
              <input
                value={cupon}
                onChange={(e) => setCupon(e.target.value)}
                placeholder="Enter coupon code"
                className="coupon-input"
              />
              <button
                className="apply-btn"
                onClick={() => {
                  if (cupon.trim() === "") {
                    Swal.fire({ icon: "warning", title: "Enter Coupon" });
                    return;
                  }
                  dispatch(resetCoupon());
                  const entered = cupon.toUpperCase();
                  if (entered in coupons) {
                    dispatch(applyCoupon(cupon));
                  } else {
                    Swal.fire({ icon: "error", title: "Invalid Coupon" });
                  }
                }}
              >
                Apply
              </button>
            </div>
            {message && <p className="coupon-message">{message}</p>}

            <div className="coupon-chips">
              <div className="coupon-chip chip-orange" onClick={() => { setDiscount(10); toast.success("10% Discount"); }}>
                <div className="chip-perc"><i className="fas fa-gift"></i> 10%</div>
                <div className="chip-code">NEWUSER10</div>
              </div>
              <div className="coupon-chip chip-green" onClick={() => { setDiscount(20); toast.success("20% Discount"); }}>
                <div className="chip-perc"><i className="fas fa-fire"></i> 20%</div>
                <div className="chip-code">SAVE20</div>
              </div>
              <div className="coupon-chip chip-pink" onClick={() => { setDiscount(30); toast.success("30% Discount"); }}>
                <div className="chip-perc"><i className="fas fa-rocket"></i> 30%</div>
                <div className="chip-code">MEGA30</div>
              </div>
            </div>

            <hr style={{borderTop: '1px solid #f3f4f6', borderBottom: 'none', margin: '0'}}/>

            <h3 className="section-title blue-icon"><i className="fas fa-envelope"></i> Enter Email</h3>
            <input
              type="email"
              className="email-input"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="Enter your email"
            />

            <h3 className="section-title blue-icon"><i className="fas fa-credit-card"></i> Select Payment Method</h3>
            <div className="payment-methods">
              <button
                className={`pay-btn ${paymentMethod === "QR" ? "active-pay" : ""}`}
                onClick={() => setPaymentMethod("QR")}
              >
                <i className="fas fa-qrcode"></i> QR Code
              </button>
              <button
                className={`pay-btn ${paymentMethod === "Card" ? "active-pay" : ""}`}
                onClick={() => setPaymentMethod("Card")}
              >
                <i className="fas fa-credit-card"></i> Card
              </button>
              <button
                className={`pay-btn ${paymentMethod === "COD" ? "active-pay" : ""}`}
                onClick={() => setPaymentMethod("COD")}
              >
                <i className="fas fa-truck"></i> COD
              </button>
            </div>

            {/* PAYMENT SECTIONS */}
            {paymentMethod === "QR" && (
              <div className="qr-section">
                <h3>Scan QR to Pay</h3>
                <div style={{ background: 'white', padding: '16px', borderRadius: '12px', display: 'inline-block', marginBottom: '10px' }}>
                  <QRCode 
                    value={`upi://pay?pa=9603262008@ybl&pn=DishDelight&am=${netPay.toFixed(2)}&cu=INR`} 
                    size={160} 
                  />
                </div>
                <p className="qr-note">Scan this code using any UPI app to complete payment.</p>
              </div>
            )}

            {paymentMethod === "Card" && (
              <div className="card-section">
                <h3>Enter Card Details</h3>
                <input type="text" placeholder="Card Number" className="card-input" value={cardDetails.number} onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })} />
                <div style={{display: 'flex', gap: '10px'}}>
                  <input type="text" placeholder="CVV" className="card-input" value={cardDetails.cvv} onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })} />
                  <input type="text" placeholder="MM/YY" className="card-input" value={cardDetails.expiry} onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })} />
                </div>
                {!otpSent && (
                  <button className="apply-btn" style={{width: '100%', padding: '10px'}} onClick={handleCardSubmit}>Submit Card Details</button>
                )}
                {otpSent && !paymentDone && (
                  <>
                    <input type="text" placeholder="Enter OTP" className="card-input" value={cardDetails.otp} onChange={(e) => setCardDetails({ ...cardDetails, otp: e.target.value })} />
                    <button className="apply-btn" style={{width: '100%', padding: '10px'}} onClick={handleOtpSubmit}>Submit OTP</button>
                  </>
                )}
                {paymentDone && <p className="payment-success">✅ Payment Completed Successfully</p>}
              </div>
            )}

            {paymentMethod === "COD" && (
              <div className="cod-section">
                <h3>Cash On Delivery</h3>
                <p className="qr-note">Your order will be delivered shortly. Please keep the exact amount ready.</p>
              </div>
            )}

            <button className="place-order-btn" onClick={handlePlaceOrder}>
              <i className="fas fa-shopping-cart"></i> Place Order
            </button>
            
            <div className="secure-note">
              <i className="fas fa-lock"></i> Safe, Secure & Hassle-free Payments
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
