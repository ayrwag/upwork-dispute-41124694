// components/MembershipPayPalButtons.tsx
'use client';

import React, { FC } from 'react';
import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import axios from 'axios';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { MembershipType } from '@/app/types';

interface PayPalButtonProps {
  amount: number | undefined;
  membershipType: MembershipType;
  offerId: number | null;
  name: string;
  handlePaymentSuccess: () => void;
  handleCancelPurchase: (message: string) => void;
}

const NonRecurringMembershipPayPalButtons: FC<PayPalButtonProps> = ({ amount, membershipType, offerId, name, handlePaymentSuccess, handleCancelPurchase }) => {
  const token = useAuthConfig();
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID + '';

  const createPayPalOrder = async (amount: number | undefined, token: string) => {
    try {
      const headers = createAuthHeaders(token);
      const response = await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/paypal/create-payment`,
        { amount, description: `Atmospheric Arcana ${membershipType.name}` },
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
      await axios.post(
        `${process.env.NEXT_PUBLIC_API_BASE_URL}/paypal/buymembership`,
        {
          payerId: data.payerID,
          paymentId: paymentId,
          amount: amount,
          membershipTypeId: membershipType.membershiptypeid,
          offerId
        },
        headers
      );
      handlePaymentSuccess();
    } catch (error) {
      console.error("Error approving payment:", error);
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || "An error occurred with your payment attempt.";
        handleCancelPurchase(errorMessage);
      } else {
        handleCancelPurchase("An unexpected error occurred. Please try again.");
      }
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

export default NonRecurringMembershipPayPalButtons;
