'use client';
import AALayout from '../components/AALayout';
import PlaceholderPage from '../components/PlaceholderPage';
import styles from '../components/AALayout.module.css';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { useUserStore } from '../store/userStore';
import TopStatusBar from '../components/TopStatusBar';
import PubLayout from '../components/PubLayout';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';

const ExploreTarotPage: React.FC = () => {
    const user = useUserStore((state) => state.user);

    return ( 
        <PubLayout>
            <BreadcrumbComponent location="Explore Tarot" />
            {user ? (
                    <TopStatusBar />
            ) : (
                <>
                    <div className={styles.statusbar}>
                        <LogoComponent />
                    </div>
                    <div
                        className="flex fixed text-white items-center"
                        style={{ right: 35, top: 24, zIndex: 20 }}
                    >
                        <LoginOrSignup />
                    </div>
                </>
            )}
            <div className={styles.contentContainer}>
                <div className={styles.content}>
                    <div className={styles.article}>
                        <h1>Explore Tarot</h1>
                        <p>Welcome to Explore Tarot at Atmospheric Arcana, where the timeless tradition of Tarot meets innovative interpretation through our custom, 
                            rebalanced deck. This section of our site is dedicated to introducing you to the world of Tarot, providing a foundational understanding of its 
                            history, symbolism, and uses, while also highlighting how Atmospheric Arcana reinterprets this mystical tool with a unique twist that integrates 
                            weather phenomena into the fabric of each reading.</p>
                        <p>Tarot has been used for centuries as a means of divination and self-discovery, utilizing a set of cards each bearing significant imagery, 
                            symbols, and stories that guide the reader and seeker toward deeper insights. At Atmospheric Arcana, we honor these traditions while also 
                            believing that the natural world&apos;s dynamics—such as weather patterns and atmospheric conditions—can deeply influence and enhance the 
                            meanings of each card. Our custom deck not only respects the core essence of Tarot but rebalances and reinvigorates it, making each reading a 
                            reflection of both personal journey and the natural environment.</p>
                        <p>On the Explore Tarot page, beginners can find easy-to-understand descriptions of Tarot&apos;s structure—from the Major and Minor Arcanas to the 
                            significance of suits and numbers—and how to interpret them. More experienced enthusiasts will appreciate our unique contributions to the 
                            practice, such as how the force of a storm can amplify the Tower&apos;s disruption or how a calm, clear day can soften the tumult traditionally 
                            associated with the Five of Cups. Each card description integrates these natural elements, offering a dual reading of both the symbolic and the 
                            literal &apos;climate&apos; surrounding the inquiry.</p>
                        <p>Our aim with Atmospheric Arcana is to provide a comprehensive platform that not only educates but also inspires our visitors to integrate the 
                            wisdom of Tarot into their daily lives, with the added dimension of atmospheric insights. Whether you are seeking guidance, contemplating a 
                            significant life decision, or simply curious about how the energies of weather can align with the Tarot pathways, Atmospheric Arcana offers a 
                            distinctive and enriching experience that connects the cycles of the sky to the cycles of life.</p>
                    </div>
                </div>
            </div>
            <PlaceholderPage />
        </PubLayout>
    );
}

export default ExploreTarotPage;
