import React from 'react';
import { FaCheckCircle, FaCircle, FaClock } from 'react-icons/fa';

const OrderStatusTracker = ({ currentStatus }) => {
  const statuses = [
    { key: 'pending', label: 'Order Placed', icon: '📦', description: 'Your order has been placed' },
    { key: 'confirmed', label: 'Confirmed', icon: '✅', description: 'Order confirmed by seller' },
    { key: 'processing', label: 'Processing', icon: '⚙️', description: 'Order is being processed' },
    { key: 'shipped', label: 'Shipped', icon: '🚚', description: 'Order has been shipped' },
    { key: 'delivered', label: 'Delivered', icon: '🏠', description: 'Order delivered successfully' }
  ];

  const currentIndex = statuses.findIndex(s => s.key === currentStatus);
  
  // If status is cancelled, show special cancellation view
  if (currentStatus === 'cancelled') {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <div style={{ 
          width: '60px', 
          height: '60px', 
          borderRadius: '50%', 
          background: '#dc3545',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 15px'
        }}>
          <span style={{ fontSize: '30px' }}>❌</span>
        </div>
        <h5 style={{ color: '#dc3545' }}>Order Cancelled</h5>
        <p className="text-muted">This order has been cancelled</p>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px 10px' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'relative',
        flexWrap: 'wrap'
      }}>
        {statuses.map((status, index) => {
          const isCompleted = index <= currentIndex;
          const isCurrent = index === currentIndex;
          
          return (
            <div key={status.key} style={{ 
              flex: 1,
              textAlign: 'center',
              position: 'relative',
              minWidth: '100px'
            }}>
              {/* Connector Line */}
              {index < statuses.length - 1 && (
                <div style={{
                  position: 'absolute',
                  top: '25px',
                  left: '50%',
                  width: 'calc(100% - 40px)',
                  height: '3px',
                  background: isCompleted ? '#dc3545' : '#e0e0e0',
                  zIndex: 1
                }} />
              )}
              
              {/* Status Dot */}
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '50%',
                background: isCompleted ? '#dc3545' : '#e0e0e0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 10px',
                position: 'relative',
                zIndex: 2,
                transition: 'all 0.3s',
                boxShadow: isCurrent ? '0 0 0 3px rgba(220,53,69,0.3)' : 'none'
              }}>
                {isCompleted ? (
                  <FaCheckCircle size={24} color="white" />
                ) : (
                  <FaCircle size={20} color="#999" />
                )}
              </div>
              
              {/* Status Label */}
              <div style={{
                fontWeight: isCompleted ? '600' : '400',
                color: isCompleted ? '#dc3545' : '#999',
                fontSize: '12px',
                marginBottom: '4px'
              }}>
                {status.label}
              </div>
              
              {/* Status Description */}
              <div style={{
                fontSize: '10px',
                color: '#aaa',
                display: 'none'
              }}>
                {status.description}
              </div>
            </div>
          );
        })}
      </div>
      
      {/* Current Status Message */}
      <div style={{
        marginTop: '20px',
        padding: '12px',
        background: '#f8f9fa',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <span style={{ color: '#dc3545', fontWeight: '500' }}>
          Current Status: {statuses[currentIndex]?.label || currentStatus}
        </span>
      </div>
    </div>
  );
};

export default OrderStatusTracker;
