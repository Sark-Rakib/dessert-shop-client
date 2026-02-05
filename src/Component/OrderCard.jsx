import React from "react";

const OrderCard = ({ order }) => {
  return (
    <div className="border-3 border-amber-200 rounded p-4 m-2">
      <h2>Product Name : {order.productName}</h2>
      <p>Quantity : {order.quantity}</p>
      <p>Total Price : {order.totalPrice}</p>
      {order.weight ? <p>Weight : {order.weight}</p> : <p>Weight : Not set</p>}
      {/* <p>Product Weight : {order.weight}</p> */}
      <p>Customer Name : {order.name}</p>
      <p>Customer Email : {order.email}</p>
      <p>Customer Phone : {order.phone}</p>
      <p>Customer District : {order.district}</p>
      <p>Customer Street : {order.street}</p>
    </div>
  );
};

export default OrderCard;
