import React from 'react';
import Image from 'next/image';
import CloudCoin from '../../../public/icons/cloudcoin.svg';

interface CoinImagesProps {
    coinCount: number;
    minCoinCount: number;
    maxCoinCount: number;
}

const CoinImages: React.FC<CoinImagesProps> = ({ coinCount, minCoinCount, maxCoinCount }) => {
    const imageSize = 60;
    const maxImages = 12;

    // Calculate the number of images based on the coin count
    const numImages = Math.max(1, Math.ceil(((coinCount - minCoinCount) / (maxCoinCount - minCoinCount)) * maxImages));
    const overlap = coinCount === maxCoinCount ? 0.75 : 0.6; // Overlap percentage

    return (
        <div className="relative flex flex-wrap justify-center" style={{ width: `${imageSize + (numImages - 1) * (imageSize * (1 - overlap))}px`, height: `${imageSize}px` }}>
            {Array.from({ length: numImages }).map((_, i) => (
                <div
                    key={i}
                    className="absolute"
                    style={{
                        left: `${i * (imageSize * (1 - overlap))}px`,
                        zIndex: numImages + i
                    }}
                >
                    <Image
                        src={CloudCoin}
                        alt="Coin"
                        width={imageSize}
                        height={imageSize}
                    />
                </div>
            ))}
        </div>
    );
};

export default CoinImages;
