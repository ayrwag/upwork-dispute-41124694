import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import DropIn from 'braintree-web-drop-in-react';
import { useAuthConfig } from '../../hooks/useAuthConfig';
import { createAuthHeaders } from '../../../lib/utils';
import { CoinPackage } from '../../types/coinpackage';
import axios, { AxiosRequestConfig } from 'axios';
import { useRouter } from 'next/navigation';

interface PaymentFormProps {
    product: CoinPackage;
    handlePaymentSuccess: (data: { transactionId: string; amount: string; status: string }) => void;
}

const PaymentForm: React.FC<PaymentFormProps> = ({ product, handlePaymentSuccess }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [clientToken, setClientToken] = useState<string | null>(null);
    const [isFormValid, setIsFormValid] = useState(false);
    const dropInInstance = useRef<any>(null); // Using 'any' temporarily for the instance type
    const token = useAuthConfig();
    const router = useRouter();

    useEffect(() => {
        const fetchClientToken = async (headers: AxiosRequestConfig) => {
            try {
                const clientToken = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/payments/client_token`, headers);
                if (clientToken) {
                    setClientToken(clientToken.data.clientToken);
                }
            } catch (error) {
                console.error("Error fetching client token:", error);
                router.push('/error');
            }
        };
        if (isLoading && token && token !== 'invalid token') {
            const headers = createAuthHeaders(token);
            fetchClientToken(headers);
            setIsLoading(false);
        }
    }, [isLoading, token, router]);

    useEffect(() => {
        console.log('clientToken:', clientToken);
    }, [clientToken]);

    const handlePaymentMethod = async () => {
        if (!dropInInstance.current) {
            console.error("Drop-in instance is not loaded.");
            router.push('/error');
        }
        try {
            const { nonce } = await dropInInstance.current.requestPaymentMethod();
            const headers = createAuthHeaders(token);
            const response = await axios.post(
                `${process.env.NEXT_PUBLIC_API_BASE_URL}/payments/checkout`,
                { nonceFromTheClient: nonce, amount: Number(product.discountedprice).toFixed(2) }, 
                headers
            );
            const resultData: { success: boolean; transaction: { transactionId: string; amount: string; status: string } } = response.data;
            if (resultData.success) {
                handlePaymentSuccess(resultData.transaction);
            }
        } catch (error) {
            console.error("Error processing payment:", error);
            router.push('/error');
        }
    };

    const handleInstance = (instance: any) => {
        dropInInstance.current = instance;
        instance.on('paymentMethodRequestable', () => {
            setIsFormValid(true);
        });
        instance.on('noPaymentMethodRequestable', () => {
            setIsFormValid(false);
        });
    };

    return (
        <div className="min-h-screen flex flex-col">
            {isLoading && <div>Loading...</div>}
            <div className="w-1/3 mx-auto p-4 bg-white rounded-lg shadow-md mt-4">
                <h2 className="text-2xl font-bold mb-4">Payment for:<br/>{product.name}</h2>
                <p>{product.description}</p>
                <Image src="/skycoin-icon.png" alt="Product Image" width={50} height={50} className="mb-2" />
                <p className="text-gray-700">Price: ${Number(product.price).toFixed(2)}</p>
                {Number(product.price) !== Number(product.discountedprice) && (
                    <p className="text-gray-700"><strong>Discounted Price: ${Number(product.discountedprice).toFixed(2)}</strong></p>
                )}
                {clientToken && (
                    <DropIn
                        options={{ authorization: clientToken }}
                        onInstance={handleInstance}
                    />
                )}
                <button 
                    className={`mt-4 w-full bg-purple-500 text-white py-2 px-4 rounded transition duration-300 ${!isFormValid ? 'opacity-50 cursor-not-allowed' : 'hover:bg-purple-700'}`}
                    onClick={handlePaymentMethod}
                    type="button"
                    disabled={!isFormValid}
                >
                    Complete Payment
                </button>
            </div>
        </div>
    );
};

export default PaymentForm;
