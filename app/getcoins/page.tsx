'use client';
import React, { useState, useEffect } from 'react';
import withAuth from '../hooks/withAuth';
import CoinPaymentForm from '../components/purchasecomponents/CoinPaymentForm';
import ProductList from '../components/purchasecomponents/ProductList';
import { CoinPackage } from '../types/coinpackage';
import axios, { AxiosRequestConfig } from 'axios';
import { useAuthConfig } from '../hooks/useAuthConfig';
import { createAuthHeaders } from '../../lib/utils';
import { useRouter } from 'next/navigation';
import AALayout from '../components/AALayout';
import styles from '../components/AALayout.module.css'
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import CustomButton from '../components/CustomButton';
import FeaturedPackage from '../components/purchasecomponents/FeaturedPackage';

const GetCoinsPage: React.FC = () => {
    const [selectedProduct, setSelectedProduct] = useState<CoinPackage | null>(null);
    const [purchasedProduct, setPurchasedProduct] = useState<CoinPackage | null>(null);
    const [coinPackages, setCoinPackages] = useState<CoinPackage[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPurchased, setIsPurchased] = useState(false);
    const token = useAuthConfig();
    const router = useRouter();
    const { fetchCoins } = useUserStore();
    const checkTokenAndLogout = useUserStore((state) => state.checkTokenAndLogout);
    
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

    const handlePaymentSuccess = () => {
        fetchCoins();
        setPurchasedProduct(selectedProduct);
        setSelectedProduct(null);
        setIsPurchased(true);
    };

    const handleProductSelect = (product: CoinPackage) => {
        checkTokenAndLogout();
        setSelectedProduct(product);
    };

    const handleCancelPayment = () => {
        checkTokenAndLogout();
        setSelectedProduct(null);
    };

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <AALayout>
        <BreadcrumbComponent location="Get Coins" />
        <div className={styles.contentContainer}>
          <div className={styles.content}>
                <h1>Purchase Cloud Coins</h1>
            </div>
            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {isPurchased && purchasedProduct? (
                    <div className={styles.content}>
                        <h1>Purchase successful!</h1>
                        <FeaturedPackage product={purchasedProduct} />
                    </div>
                ) : (
                    <ProductList products={coinPackages} onSelectProduct={handleProductSelect} />
                )}
                {selectedProduct && (
                    <CoinPaymentForm 
                        product={selectedProduct} 
                        handlePaymentSuccess={handlePaymentSuccess} 
                        handleCancelPurchase={handleCancelPayment}  
                        onClose={() => setSelectedProduct(null)}
                    />
                )}
            </main>
            <CustomButton type='close' onClick={() => router.back()}>
                Close
            </CustomButton>
        </div>
        </AALayout>
    );
};

export default withAuth(GetCoinsPage);
