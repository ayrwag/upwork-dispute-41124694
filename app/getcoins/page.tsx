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
import styles from './Page.module.css'
import { useUserStore } from '../store/userStore';
import { useSessionManagement } from '../hooks/useSessionManagement';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import CustomButton from '../components/CustomButton';
import FeaturedPackage from '../components/purchasecomponents/FeaturedPackage';
import { Discount, Offer } from '../types/offer';

const GetCoinsPage: React.FC = () => {
    const [selectedProduct, setSelectedProduct] = useState<CoinPackage | null>(null);
    const [selectedDiscount, setSelectedDiscount] = useState<Discount | null>(null);
    const [purchasedProduct, setPurchasedProduct] = useState<CoinPackage | null>(null);
    const [coinPackages, setCoinPackages] = useState<CoinPackage[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isPurchased, setIsPurchased] = useState(false);
    const [offers, setOffers] = useState<Offer[]>([]);
    const [isError, setIsError] = useState(false);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const user = useUserStore((state) => state.user);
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
                setIsError(true);
                setErrorMessage("Failed to load coin packages. Please try again later.");
                console.error("Error fetching coin packages:", error);
            }
        };

        const fetchOffers = async (headers: AxiosRequestConfig) => {
            if (!user) return;
            try {
                const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/offers/user/${user.userId}/type/package`;
                const offers = await axios.get(url, headers);
                if (offers) {
                    const offerList: Offer[] = offers.data;
                    if (offerList.length > 0) {
                        setOffers(offerList);
                    }
                }
            } catch (error) {
                setIsError(true);
                setErrorMessage("Failed to load offers. Please try again later.");
                console.error("Error fetching offers:", error);
            }
        }

        if (isLoading && token && token !== 'invalid token') {
            const headers = createAuthHeaders(token);
            fetchCoinPackages(headers);
            fetchOffers(headers);
            setIsLoading(false);
        }
    }, [isLoading, token, router, user]);

    const handlePaymentSuccess = () => {
        fetchCoins();
        setPurchasedProduct(selectedProduct);
        setSelectedProduct(null);
        setIsPurchased(true);
        setIsError(false);
        setErrorMessage(null);
    };

    const handleProductSelect = (product: CoinPackage, discount?: Discount) => {
        checkTokenAndLogout();
        setSelectedProduct( product );
        setSelectedDiscount( discount || null );
        setIsPurchased(false);
        setIsError(false);
    };

    const handleClosePaymentForm = () => {
        setSelectedProduct(null);
        setSelectedDiscount(null);
    }
    
    const handleCancelPayment = () => {
        checkTokenAndLogout();
        setSelectedProduct(null);
        setSelectedDiscount(null);
        setIsPurchased(false);
        setPurchasedProduct(null);
        setIsError(true);
        setErrorMessage("Payment was cancelled or failed. Please try again.");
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
                <main className={styles.newmain}>
                    {isError && (
                        <div className={styles.errorContainer}>
                            <h2>Error</h2>
                            <p>{errorMessage}</p>
                        </div>
                    )}
                    {isPurchased && purchasedProduct? (
                        <div className={styles.purchaseSuccess}>
                            <h2 className={styles.purchaseTitle}>Purchase successful!</h2>
                            <p className={styles.purchaseLabel}>Payment for:</p>
                            <FeaturedPackage product={purchasedProduct} />
                        </div>
                    ) : (
                        <div className={styles.centerMe} style={{ zIndex: 100 }}>
                            <ProductList products={coinPackages} onSelectProduct={handleProductSelect} offers={offers}/>
                        </div>
                    )}
                    {selectedProduct && (
                        <div style={{ position: 'relative', zIndex: 150 }}>
                            <CoinPaymentForm 
                                product={selectedProduct} 
                                discount={selectedDiscount}
                                handlePaymentSuccess={handlePaymentSuccess} 
                                handleCancelPurchase={handleCancelPayment}  
                                onClose={handleClosePaymentForm}
                            />
                        </div>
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
