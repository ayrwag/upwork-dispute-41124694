// components/PayPalButton.tsx
'use client';

import React, { FC } from 'react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { useRouter } from 'next/navigation';

interface PayPalButtonProps {
  amount: string;
  handlePaymentSuccess: (newCoinBalance: number) => void;
  handleCancelPurchase: () => void;
}

const PayPalButton: FC<PayPalButtonProps> = ({ amount, handlePaymentSuccess, handleCancelPurchase }) => {
  const token = useAuthConfig();
  const router = useRouter();
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID + ''; // 'AU-hzNCfGvlWeK0o3uekaxlZqVrIocZ6OQhvdLt8jKLCVDAncKYKPNMRj1q6s-Cl5sNbz5RDPd-gz_T_';

  const createPayPalOrder = async (amount: string, token: string) => {
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/paypal/create-payment`,
        { amount },
        headers
      );
      return {
        orderID: response.data.id, // EC-XXXXXX token
        payerId: response.data.payerId, // PayerID
        paymentID: response.data.paymentId // PAYID-XXXXXX payment ID
      };
    } catch (error) {
      console.error("Error creating order:", error);
      throw error;
    }
  };

  const executePayPalPayment = async (data: any, token: string, paymentId: string) => {
    console.log('data:', data, 'paymentId:', paymentId);
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/paypal/execute-payment`,
        {
          payerId: data.payerID,
          paymentId: paymentId,
          amount: amount
        },
        headers
      );
      handlePaymentSuccess(response.data.newCoinBalance);
    } catch (error) {
      console.error("Error approving payment:", error);
      handleCancelPurchase();
    }
  };

  return (
    <PayPalScriptProvider options={{ clientId }}>
      <PayPalButtons
        style={{
          shape: "pill",
          layout: "vertical",
          color: "gold",
          label: "buynow",
        }}
        createOrder={async (data, actions) => {
          const { orderID, paymentID } = await createPayPalOrder(amount, token);
          localStorage.setItem('paymentID', paymentID);
          return orderID;
        }}
        onApprove={async (data, actions) => {
          const paymentID = localStorage.getItem('paymentID');
          await executePayPalPayment(data, token, paymentID + '')
        }}
      />
    </PayPalScriptProvider>
  );
};

export default PayPalButton;
