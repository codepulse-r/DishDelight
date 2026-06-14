import React from "react";
import { useSelector } from "react-redux";
import "./Orders.css";

function Orders() {
  const orderData = useSelector((state) => state.orders?.orders || []);

  const getStatusProps = (index) => {
    const mod = index % 3;
    if (mod === 0) return { status: 'Delivered', icon: 'fas fa-check-circle', class: 'delivered' };
    if (mod === 1) return { status: 'Preparing', icon: 'far fa-clock', class: 'preparing' };
    return { status: 'Cancelled', icon: 'far fa-times-circle', class: 'cancelled' };
  };

  return (
    <div className="orders-page-wrapper">
      
      <div className="orders-header">
        <div className="orders-title-box">
          <div className="orders-icon-wrap">
            <i className="fas fa-shopping-bag"></i>
          </div>
          <div>
            <h1 className="orders-title-text">My Orders</h1>
            <p className="orders-subtitle">Track and manage all your orders in one place</p>
          </div>
        </div>
        <button className="refresh-btn" onClick={() => window.location.reload()}>
          <i className="fas fa-sync-alt"></i> Refresh Orders
        </button>
      </div>

      <div className="orders-list">
        {orderData.length === 0 ? (
          <h2 className="empty-orders">No Orders Yet</h2>
        ) : (
          orderData.map((order, index) => {
            const statusProps = getStatusProps(index);
            // Default to showing the first item's image and name
            const firstItem = order.items && order.items[0] ? order.items[0] : null;

            return (
              <div key={index} className="order-card-new">
                
                <div className="order-top-row">
                  <div className="order-info-group">
                    <div className="order-info-icon icon-green">
                      <i className="far fa-calendar-alt"></i>
                    </div>
                    <div className="order-info-text">
                      <span className="order-info-label">Order Date</span>
                      <span className="order-info-value">{order.date}</span>
                    </div>
                  </div>

                  <div className="divider-vert"></div>

                  <div className="order-info-group">
                    <div className="order-info-icon icon-blue">
                      <i className="far fa-credit-card"></i>
                    </div>
                    <div className="order-info-text">
                      <span className="order-info-label">Payment Method</span>
                      <span className="order-info-value">{order.payment === 'QR' ? 'QR Code' : order.payment === 'Card' ? 'Card' : 'Cash on Delivery'}</span>
                    </div>
                  </div>

                  <div className="order-top-right">
                    <div className={`status-pill ${statusProps.class}`}>
                      <i className={statusProps.icon}></i> {statusProps.status}
                    </div>
                    <button className="arrow-btn">
                      <i className="fas fa-chevron-right"></i>
                    </button>
                  </div>
                </div>

                <div className="divider-horiz"></div>

                <div className="order-bottom-row">
                  <div className="order-items-summary">
                    {firstItem && (
                      <>
                        <img src={firstItem.imageurl} alt={firstItem.name} className="order-item-img" />
                        <div className="order-item-details">
                          <h4>{firstItem.name} {order.items.length > 1 ? `+ ${order.items.length - 1} more` : ''}</h4>
                          <div className="order-item-qty">
                            &times; {firstItem.quantity} 
                            <span className="order-item-price">₹{firstItem.price}</span>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  <div className={`order-total-box ${statusProps.class}`}>
                    <span className="total-box-label">Total Amount</span>
                    <span className="total-box-value">₹{Number(order.total).toFixed(2)}</span>
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}

export default Orders;
