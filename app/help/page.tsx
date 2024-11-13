// app/help/page.tsx
'use client';
import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { BreadcrumbComponent } from '../components/BreadcrumbComponent';
import { useUserStore } from '../store/userStore';
import TopStatusBar from '../components/TopStatusBar';
import PubLayout from '../components/PubLayout';
import LogoComponent from '../components/statusbar/LogoComponent';
import LoginOrSignup from '../components/LoginOrSignup';
import { ValidateCtaToast } from '../components/ValidateCtaToast';
import CustomButton from '../components/CustomButton';
import FaqAccordion from './FaqAccordion';
import { useAuthConfig } from '@/app/hooks/useAuthConfig';
import { createAuthHeaders } from '@/lib/utils';
import styles from '../components/AALayout.module.css';
import { Article } from '../types/article';
import Link from 'next/link';
import FavoriteComponent from '../components/FavoriteComponent';

const HelpPage: React.FC = () => {
  const router = useRouter();
  const user = useUserStore((state) => state.user);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Article[]>([]);
  const [favoriteArticles, setFavoriteArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(false);
  const [isSearched, setIsSearched] = useState(false);
  const token = useAuthConfig();

  useEffect(() => {
    const fetchFavoriteArticles = async () => {
      if (!token || token === 'invalid token') {
        return;
      }

      try {
        const headers = createAuthHeaders(token);
        const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/favorites/articles`, headers);
        setFavoriteArticles(response.data);
      } catch (error) {
        console.error('Error fetching favorited articles:', error);
      }
    };

    fetchFavoriteArticles();
  }, [token]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    setIsSearched(true);
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/articles/search?query=${encodeURIComponent(searchQuery)}`);
      setSearchResults(response.data);
    } catch (error) {
      console.error("Error fetching search results:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchQueryChange = (value: string) => {
    setSearchQuery(value);
    if (value.trim() === '') {
      setIsSearched(false);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <PubLayout>
      <BreadcrumbComponent location="Help & Support" />
      {user ? (
        <TopStatusBar />
      ) : (
        <>
          <div className={styles.statusbar}>
            <LogoComponent />
          </div>
          <div className={styles.loginSignup}>
            <LoginOrSignup />
          </div>
        </>
      )}
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <h1>Help & Support</h1>
          <p className={styles.description}>Welcome to the Help & Support section! Here you can find answers to common questions and learn more about using Atmospheric Arcana, from daily 
            readings to exploring the Tarot Marketplace. Start by searching or browsing the topics below to get the guidance you need.</p>
        </div>
        <div className={styles.helpContent}>
          <div className={styles.searchBox}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchQueryChange(e.target.value)}
              onKeyDown={handleKeyDown}
              className={styles.searchInput}
              placeholder="Search help articles..."
            />
            <CustomButton type='action' onClick={handleSearch}>
              Search
            </CustomButton>
          </div>
          <div className={styles.searchResults}>
            {loading && <p>Loading...</p>}
            {searchResults.length === 0 && !loading && searchQuery && isSearched && <p>No results found.</p>}
            {searchResults.map((article) => (
              <div key={article.articleid} className={styles.searchResultItem}>
                <a href={`/help/${article.articleid}`}>
                  <h3>{article.title}</h3>
                  <p>{article.subtitle}</p>
                </a>
              </div>
            ))}
          </div>
          
          {favoriteArticles.length > 0 && (
            <div className={styles.favoriteArticles}>
              <h2>Your Favorite Articles</h2>
              {favoriteArticles.map((article) => (
                <div key={article.articleid} className={styles.favoriteArticleItem}>
                  <div className={styles.favoriteHeader}>
                    <FavoriteComponent entityType="article" entityId={article.articleid}/>
                    <Link className={styles.adjustUp} href={`/help/${article.articleid}`}>
                      <h3 className={styles.favoriteTitle}>{article.title}</h3>
                    </Link>                    
                  </div>
                  <p className={styles.favoriteDescription}>{article.subtitle}</p>
                </div>
              ))}
            </div>
          )}

          <FaqAccordion />
        </div>
      </div>
      <ValidateCtaToast showOnLoad={user?.isEmailVerified === false} />
      <CustomButton type='close' onClick={() => router.push('/')}>Close</CustomButton>
    </PubLayout>
  );
};

export default HelpPage;
