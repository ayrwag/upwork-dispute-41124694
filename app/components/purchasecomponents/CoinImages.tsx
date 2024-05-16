import React from 'react';
import Image from 'next/image';

interface CoinImagesProps {
    coinCount: number;
    minCoinCount: number;
    maxCoinCount: number;
}

const CoinImages: React.FC<CoinImagesProps> = ({ coinCount, minCoinCount, maxCoinCount }) => {
    const coinImage = "/skycoin-icon.png"; // Path to coin image
    const imageSize = 60; // Coin image size in px
    const maxImages = 15; // Maximum number of images for the largest coin count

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
                        zIndex: numImages - i
                    }}
                >
                    <Image
                        src={coinImage}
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
