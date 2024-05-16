import React from 'react';
import CoinImages from './CoinImages';
import { CoinPackage } from '../../types/coinpackage';
import InfoBox from '../InfoBox';

interface ProductListProps {
    products: CoinPackage[];
    onSelectProduct: (product: CoinPackage) => void;
}

const ProductList: React.FC<ProductListProps> = ({ products, onSelectProduct }) => {
    const minCoinCount = Math.min(...products.map(product => product.coincount));
    const maxCoinCount = Math.max(...products.map(product => product.coincount));

    const calculateDiscount = (originalPrice: number, discountedPrice: number) => {
        return Math.round((1 - (discountedPrice / originalPrice)) * 100);
    };

    return (
        <div className="container mx-auto">
            <InfoBox>
                <p className="text-lg text-gray-700">
                    Cloud coins are used for purchasing additional readings and activities on our site. While members enjoy up to 3 card interpretations in their daily outlook as part of their membership, these coins provide more opportunities for deeper exploration and engagement.
                </p>
            </InfoBox>
            <div className="max-w-5xl mx-auto grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-2">
                {products.map(product => (
                    <div key={product.coinpackageid} className="bg-white bg-opacity-70 hover:bg-opacity-90 p-4 rounded-lg shadow-md flex flex-col items-center transition duration-300">
                        <div className="relative mb-4">
                            <CoinImages coinCount={product.coincount} minCoinCount={minCoinCount} maxCoinCount={maxCoinCount} />
                        </div>
                        <h3 className="text-xl font-semibold mb-2 text-center">{product.name}</h3>
                        <p className="text-gray-600 text-center mb-2">{product.description}</p>
                        <p className="text-gray-700 text-center">{product.coincount} Coins</p>
                        <div className="text-center">
                            {Number(product.price) !== Number(product.discountedprice) ? (
                                <>
                                    <p className="text-gray-700 line-through text-lg">${Number(product.price).toFixed(2)}</p>
                                    <p className="text-green-600 text-xl font-bold">${Number(product.discountedprice).toFixed(2)}</p>
                                    <p className="text-green-500 text-sm">Save {calculateDiscount(Number(product.price), Number(product.discountedprice))}%</p>
                                </>
                            ) : (
                                <p className="text-gray-700 text-xl font-bold">${Number(product.price).toFixed(2)}</p>
                            )}
                        </div>
                        <button 
                            className="mt-4 w-full bg-purple-500 text-white py-2 px-4 rounded hover:bg-purple-700 transition duration-300"
                            onClick={() => onSelectProduct(product)}
                        >
                            Select
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProductList;
