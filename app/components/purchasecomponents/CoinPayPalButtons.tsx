// components/CoinPayPalButton.tsx
'use client';

import React, { FC } from 'react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { useRouter } from 'next/navigation';

interface PayPalButtonProps {
  amount: string;
  packageId: number;
  handlePaymentSuccess: () => void;
  handleCancelPurchase: () => void;
}

const CoinPayPalButtons: FC<PayPalButtonProps> = ({ amount, packageId, handlePaymentSuccess, handleCancelPurchase }) => {
  const token = useAuthConfig();
  const router = useRouter();
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID + ''; // 'AU-hzNCfGvlWeK0o3uekaxlZqVrIocZ6OQhvdLt8jKLCVDAncKYKPNMRj1q6s-Cl5sNbz5RDPd-gz_T_';

  const createPayPalOrder = async (amount: string, token: string) => {
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/paypal/create-payment`,
        { amount, description: 'Atmospheric Arcana Cloud Coins' },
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
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/paypal/buycoins`,
        {
          payerId: data.payerID,
          paymentId: paymentId,
          amount: amount,
          packageId: packageId
        },
        headers
      );
      handlePaymentSuccess();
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

export default CoinPayPalButtons;
