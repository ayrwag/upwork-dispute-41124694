'use client';
import React, { useState, useEffect } from 'react';
import withAuth from '../hooks/withAuth';
import PaymentForm from '../components/purchasecomponents/PaymentForm';
import ProductList from '../components/purchasecomponents/ProductList';
import SuccessMessage from '../components/purchasecomponents/SuccessMessage';
import { CoinPackage } from '../types/coinpackage';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { useRouter } from 'next/navigation';
import { useTheme } from "next-themes";
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css'
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import CustomButton from '../components/CustomButton';

const GetCoinsPage: React.FC = () => {
    const [selectedProduct, setSelectedProduct] = useState<CoinPackage | null>(null);
    const [coinPackages, setCoinPackages] = useState<CoinPackage[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [paymentSuccess, setPaymentSuccess] = useState<{ transactionId: string; amount: string } | null>(null);
    const token = useAuthConfig();
    const router = useRouter();
    const { theme } = useTheme();
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
    const customButtonStyle = {
        bottom: '0',
        left: '86vw',
        width: '12vw'
    };
    
    useSessionManagement(checkTokenAndLogout);

    useEffect(() => {
        const fetchCoinPackages = async (headers: AxiosRequestConfig) => {
            try {
                const packages = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/coinpackages`, headers);
                if (packages) {
                    setCoinPackages(packages.data);
                }
            } catch (error) {
                console.error("Error fetching coin packages:", error);
                router.push('/error');
            }
        };

        if (isLoading && token && token !== 'invalid token') {
            const headers = createAuthHeaders(token);
            fetchCoinPackages(headers);
            setIsLoading(false);
        }
    }, [isLoading, token, router]);

    const handlePaymentSuccess = (transaction: { transactionId: string; amount: string; status: string }) => {
        console.log('Payment successful:', transaction);
        setPaymentSuccess({ transactionId: transaction.transactionId, amount: transaction.amount });
        // Handle post-payment logic here, such as updating the user's order status or redirecting to a success page
    };

    const handleProductSelect = (product: CoinPackage) => {
        checkTokenAndLogout();
        setSelectedProduct(product);
    };

    return (
        <AALayout>
        <BreadcrumbComponent location="Get Coins" />
        <div className={styles.contentContainer}>
          <div className={styles.content}>
                <h1>Purchase Cloud Coins</h1>
            </div>
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {paymentSuccess ? (
                    <SuccessMessage transactionId={paymentSuccess.transactionId} amount={paymentSuccess.amount} />
                ) : selectedProduct ? (
                    <PaymentForm product={selectedProduct} handlePaymentSuccess={handlePaymentSuccess} />
                ) : (
                    isLoading ? (
                        <div>Loading...</div>
                    ) : (
                        <ProductList products={coinPackages} onSelectProduct={handleProductSelect} />
                    )
                )}
            </main>
            <CustomButton type='submit' onClick={() => router.back()} overrideStyles={customButtonStyle}>
                Close
            </CustomButton>
        </div>
        </AALayout>
    );
};

export default withAuth(GetCoinsPage);
